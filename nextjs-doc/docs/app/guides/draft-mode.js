registerDocument("/docs/app/guides/draft-mode", {
  ko: `<p>Draft Mode는 에디터가 어떻게 초안 또는 진입 컨텐츠가 재검증 없이 사이트에 렌더링되는 방법을 볼 수 있습니다. 에디터는 Draft Mode, cached 또는 pre-rendered content 는 우회되고, upstream 소스에서 직접 fetched. 다른 방문객은 페이지의 캐시 또는 사전 렌더링 된 버전을 계속 볼 수 있습니다.</p>
<p>귀하의 데이터-그림 코드는 CMS가 같은 URL에서 초안 및 게시 된 콘텐츠를 제공 한 경우 변경할 필요가 없습니다. 그렇지 않으면 CMS가 별도의 초안 엔드포인트를 사용할 때 볼 수 있습니다. <a href="#/docs/app/guides/draft-mode#when-your-cms-uses-a-separate-draft-endpoint">↗ CMS가 별도의 초안 엔드포인트를 사용했을 때</a></p>
<h2 id="what-draft-mode-does">Draft 모드가 무엇인지</h2>
<p>Draft 모드가 요청을 사용할 때:</p>
<ul>
<li><code>fetch()</code> 호출은 다음을 건너 뛰기.js fetch 캐시를 건너 뛰고 네트워크에 직접 히트합니다.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache">'use cache'</a>의 재 컴파일러에 대한 컴포넌트와 기능, 그리고 그 결과는 캐시에 저장되지 않습니다.</li>
<li><a href="#/docs/app/api-reference/functions/unstable_cache">unstable_cache</a>는 읽고 쓰기는 같은 방법으로 우회됩니다.</li>
<li>페이지는 ISR 응답 캐시에서 제외되며 <code>Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate</code>로 제공됩니다.</li>
</ul>
<p>이 효과는 페이지가 생성된 상태인지, 캐시에서 제공되거나 ISR을 통해 재검증됩니다.</p>
<h2 id="what-this-guide-covers">이 가이드 커버</h2>
<p>이 가이드는 다음과 같다:</p>
<ul>
<li>당신의 headless CMS는 구성 가능한 미리보기 URL을 지원합니다 (대부분은).</li>
<li>CMS는 편집기가 "Preview"를 클릭 할 때 새로운 탭에서 <code>/api/draft?secret=XXX&amp;slug=/posts/foo</code>과 같은 URL을 엽니 다. 비밀은 공유 토큰입니다. 슬러그는 미리보기 경로입니다.</li>
<li>Next.js 앱은 비밀을 검증하고, Draft 모드를 활성화하고, 슬러그로 리디렉션합니다.</li>
</ul>
<p>그 마음으로, 이 가이드의 나머지는 다음을 통해 걸어:</p>
<ol>
<li>쿠키 설정으로 Draft Mode를 활성화하는 Route Handler 만들기.</li>
<li>CMS에서 공유된 비밀과 슬러그로 핸들링.</li>
<li>최신 초안을 읽는 페이지 렌더링.</li>
<li>출구 형태로 미리보기 배너를 표시합니다.</li>
</ol>
<p>그런 다음 설정에 따라:</p>
<ul>
<li><code>'use cache'</code> 경계에서 미리보기 상태를 서핑하기위한 캐시 컴포넌트가있는 초안 모드. <a href="#/docs/app/guides/draft-mode#draft-mode-with-cache-components">↗ Cache 컴포넌트와 Draft 모드</a></li>
<li>CMS가 <code>isEnabled</code>의 fetch URL을 분기위한 별도의 초안 엔드포인트를 사용합니다. <a href="#/docs/app/guides/draft-mode#when-your-cms-uses-a-separate-draft-endpoint">↗ CMS가 별도의 초안 엔드포인트를 사용했을 때</a></li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>안전한 것, 읽기 전용 방법이어야합니다. 쿠키를 통해 Draft Mode를 활성화하고, 향후 요청에 영향을 미치는 작업은 <code>POST</code>를 사용해야 합니다. 엔트리 핸들러는 CMS 미리보기 통합을 아끼지 않기 때문에 <code>GET</code>을 사용합니다. CMS는 <code>GET</code> 요청이 있는 새로운 브라우저 탭에서 URL을 엽니다. 단계 4에서 출구 교류는 <code>POST</code> (서버 행동 또는 <code>POST</code> 경로 Handler를 통해)를 이용합니다. <a href="#/docs/app/getting-started/mutating-data">↗ Server Action</a></p>
</blockquote>
<h2 id="step-1-create-a-route-handler">1 단계 : Route Handler 만들기</h2>
<p>Draft Mode 쿠키를 설정하는 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>를 만듭니다. 예를 들어 <code>app/api/draft/route.ts</code>은 어떤 이름을 가질 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/draft/route.ts"'><code>import { draftMode } from 'next/headers'

export async function GET(request: Request) {
  const draft = await draftMode()
  draft.enable()
  return new Response('Draft mode is enabled')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/draft/route.js"'><code>import { draftMode } from 'next/headers'

export async function GET(request) {
  const draft = await draftMode()
  draft.enable()
  return new Response('Draft mode is enabled')
}</code></pre>
<p><code>draft.enable()</code>은 <code>__prerender_bypass</code>라는 쿠키를 설정합니다. 이 쿠키를 수행하는 데 필요한 요청은 위의 모든 캐시 레이어를 건너 뛰는 것입니다.</p>
<p><code>/api/draft</code>을 방문하여 수동으로 테스트하고 브라우저 개발자 도구를 찾고 있습니다. <code>Set-Cookie</code> 응답 헤더를 참조하십시오.</p>
<p>작성된대로 핸들러는 공개됩니다. <code>/api/draft</code>을 보인 사람은 Draft Mode를 스스로 가능하게 합니다. Step 2는 공유된 비밀과 함께 닫습니다. CMS만 호출할 수 있습니다.</p>
<h2 id="step-2-access-the-route-handler-from-your-headless-cms">단계 2: 당신의 headless CMS에서 경로 Handler에 접근</h2>
<blockquote>
<p>이 단계는 사용자 정의 초안 URL을 설정하는 데 사용할 수 있는 헤더리스 CMS가 가정합니다. 그렇지 않으면, 여전히이 방법을 사용하여 초안 URL을 보안 할 수 있지만 수동으로 초안 URL을 생성하고 액세스 할 필요가 있습니다. 특정 단계는 사용중인 CMS를 사용하지 않는 것에 따라 다를 것입니다.</p>
</blockquote>
<p>보안을 위해 헤드리스 CMS의 Route Handler에 접근하십시오.</p>
<ol>
<li>토큰 생성기를 사용하여 비밀 토큰 문자열을 만듭니다. 이 비밀은 Next.js 앱과 headless CMS에서만 알려져 있습니다.</li>
<li>헤더가 없는 CMS가 사용자 정의 초안 URL을 설정하는 경우, 초안 URL을 지정합니다. (이 경우 루트 핸들러가 <code>app/api/draft/route.ts</code>)에 있습니다. 예를 들어:</li>
</ol>
<pre data-lang='bash title="Terminal"'><code>https://&lt;your-site&gt;/api/draft?secret=&lt;token&gt;&amp;slug=&lt;path&gt;</code></pre>
<blockquote>
<ul>
<li><code>&lt;your-site&gt;</code>은 배포 도메인이어야 합니다.</li>
<li><code>&lt;token&gt;</code>은 생성된 비밀 토큰으로 대체되어야 합니다.</li>
<li><code>&lt;path&gt;</code>은 볼 수있는 페이지의 경로가 있어야한다. <code>/posts/one</code>를보고 싶다면 <code>&amp;slug=/posts/one</code>을 사용해야 합니다.</li>
</ul>
<p>당신의 headless CMS는 <code>&lt;path&gt;</code>이 CMS의 데이터를 다음과 같이 동적으로 설정할 수 있도록 초안 URL에서 변수를 포함 할 수 있도록 허용 할 수 있습니다 : <code>&amp;slug=/posts/{entry.fields.slug}</code></p>
</blockquote>
<ol start="3">
<li>Route Handler에서 비밀 일치와 <code>slug</code> 매개 변수가 존재한다는 것을 확인하십시오 (아니면 요청이 실패해야 함), <code>draft.enable()</code>를 설정하여 쿠키를 설정 한 다음 <code>slug</code>에 의해 지정된 경로로 브라우저를 리디렉션하십시오.</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/draft/route.ts"'><code>import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const secret = searchParams.get('secret')
  const slug = searchParams.get('slug')

  // This secret should only be known to this Route Handler and the CMS
  if (secret !== 'MY_SECRET_TOKEN' || !slug) {
    return new Response('Invalid token', { status: 401 })
  }

  // Verify the slug exists in the CMS before enabling Draft Mode
  const post = await getPostBySlug(slug)
  if (!post) {
    return new Response('Invalid slug', { status: 401 })
  }

  const draft = await draftMode()
  draft.enable()

  // Redirect to the path from the fetched post, not from searchParams,
  // to avoid open redirect vulnerabilities
  redirect(post.slug)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/draft/route.js"'><code>import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const secret = searchParams.get('secret')
  const slug = searchParams.get('slug')

  if (secret !== 'MY_SECRET_TOKEN' || !slug) {
    return new Response('Invalid token', { status: 401 })
  }

  const post = await getPostBySlug(slug)
  if (!post) {
    return new Response('Invalid slug', { status: 401 })
  }

  const draft = await draftMode()
  draft.enable()

  redirect(post.slug)
}</code></pre>
<p>성공하면 브라우저는 Draft Mode 쿠키 설정으로 대상 경로로 리디렉션됩니다.</p>
<h2 id="step-3-preview-the-draft-content">3 단계 : 초안 콘텐츠를 미리보기</h2>
<p>Draft Mode가 캐시를 자동으로 우회하기 때문에, 귀하의 페이지는 Draft Mode가 신선한 콘텐츠를 수신하는지 알 필요가 없습니다. 일반적으로 Fetch는 다음과 같습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/posts/[slug]/page.tsx"'><code>async function getPost(slug: string) {
  const res = await fetch(\`https://cms.example.com/posts/\${slug}\`)
  return res.json()
}

export default async function Page({ params }: PageProps&lt;'/posts/[slug]'&gt;) {
  const { slug } = await params
  const post = await getPost(slug)

  return (
    &lt;main&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;article&gt;{post.content}&lt;/article&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/posts/[slug]/page.js"'><code>async function getPost(slug) {
  const res = await fetch(\`https://cms.example.com/posts/\${slug}\`)
  return res.json()
}

export default async function Page({ params }) {
  const { slug } = await params
  const post = await getPost(slug)

  return (
    &lt;main&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;article&gt;{post.content}&lt;/article&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>Draft Mode 쿠키가 현재 존재할 때, <code>fetch</code>는 Next.js <code>fetch</code> 캐시를 건너 뛰고 현재 초안을 위해 CMS를 보였습니다. 그렇지 않으면 동일한 요청은 캐시에서 평소처럼 제공될 수 있습니다.</p>
<p>CMS가 동일한 엔드포인트에서 제공한 것보다 다른 URL을 사용한다면 CMS가 별도의 초안 엔드포인트를 사용할 때 볼 수 있습니다. <a href="#/docs/app/guides/draft-mode#when-your-cms-uses-a-separate-draft-endpoint">↗ CMS가 별도의 초안 엔드포인트를 사용했을 때</a></p>
<h2 id="step-4-show-a-preview-indicator">단계 4 : 미리보기 표시 표시기</h2>
<p><code>isEnabled</code>은 편집기에 신호로 가장 유용합니다. 초안 콘텐츠를보고있는 배너, 출구로가는 방법. 루트 레이아웃의 표시기를 렌더링하여 모든 미리보기 페이지에서 나타납니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/preview-banner.tsx"'><code>import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

async function exitPreview() {
  'use server'
  const draft = await draftMode()
  draft.disable()
  redirect('/')
}

export async function PreviewBanner() {
  const { isEnabled } = await draftMode()
  if (!isEnabled) return null

  return (
    &lt;aside role="status"&gt;
      Preview mode is on.{' '}
      &lt;form action={exitPreview}&gt;
        &lt;button type="submit"&gt;Exit preview&lt;/button&gt;
      &lt;/form&gt;
    &lt;/aside&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/preview-banner.js"'><code>import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

async function exitPreview() {
  'use server'
  const draft = await draftMode()
  draft.disable()
  redirect('/')
}

export async function PreviewBanner() {
  const { isEnabled } = await draftMode()
  if (!isEnabled) return null

  return (
    &lt;aside role="status"&gt;
      Preview mode is on.{' '}
      &lt;form action={exitPreview}&gt;
        &lt;button type="submit"&gt;Exit preview&lt;/button&gt;
      &lt;/form&gt;
    &lt;/aside&gt;
  )
}</code></pre>
<p>Draft Mode를 <code>GET</code> Route Handler와도 연결하지만 <code>POST</code>는 <a href="#/docs/app/getting-started/mutating-data">Server Action</a>을 통해 제출한 양식을 통해 더 정확하지만 <code>POST</code> Route Handler에 대해 설명합니다.</p>
<p><code>GET</code> Route Handler를 사용한다면 <code>&lt;form method="GET"&gt;</code>보다 <a href="#/docs/app/api-reference/components/link">&lt;Link&gt;</a>를 트리거하십시오. Next.js prefetches <code>&lt;Link&gt;</code> 컴포넌트는 기본적으로 편집기 클릭 전에 쿠키를 삭제할 것입니다. 양식은 메소드에 관계없이 미리 표시되지 않습니다.</p>
<h2 id="draft-mode-with-cache-components">Cache 컴포넌트와 Draft 모드</h2>
<p><code>isEnabled</code> 내부 <a href="#/docs/app/api-reference/directives/use-cache">'use cache'</a> 범위를 읽을 수 있습니다 캐시 된 컴포넌트에서 미리보기 표시기를 렌더링합니다. 캐시 우회 여전히 적용되므로 모든 초안 요청에 신선한 데이터가있는 컴포넌트 재 컴파일.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/posts/[slug]/page.tsx"'><code>import { draftMode } from 'next/headers'

async function Post({ slug }: { slug: string }) {
  'use cache'

  const post = await fetch(\`https://cms.example.com/posts/\${slug}\`).then((r) =&gt;
    r.json()
  )
  const { isEnabled } = await draftMode()

  return (
    &lt;article&gt;
      {isEnabled &amp;&amp; &lt;p role="status"&gt;Draft preview&lt;/p&gt;}
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;div&gt;{post.content}&lt;/div&gt;
    &lt;/article&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/posts/[slug]/page.js"'><code>import { draftMode } from 'next/headers'

async function Post({ slug }) {
  'use cache'

  const post = await fetch(\`https://cms.example.com/posts/\${slug}\`).then((r) =&gt;
    r.json()
  )
  const { isEnabled } = await draftMode()

  return (
    &lt;article&gt;
      {isEnabled &amp;&amp; &lt;p role="status"&gt;Draft preview&lt;/p&gt;}
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;div&gt;{post.content}&lt;/div&gt;
    &lt;/article&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>draftMode().enable()</code> 및 <code>draftMode().disable()</code>는 캐싱 지침 범위 내에서 호출 할 수 없습니다. 대신 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a> 또는 <a href="#/docs/app/getting-started/mutating-data">Server Action</a>에서 엽록 다이어그램을 호출 할 수 없습니다.</p>
</blockquote>
<h2 id="when-your-cms-uses-a-separate-draft-endpoint">CMS가 별도의 초안 엔드포인트를 사용했을 때</h2>
<p>CMS가 다른 URL에서 초안 콘텐츠를 노출하거나 다른 자격 증명을 필요로한다면 <code>isEnabled</code>에서 fetch를 지칭하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/posts/[slug]/page.tsx"'><code>import { draftMode } from 'next/headers'

async function getPost(slug: string) {
  const { isEnabled } = await draftMode()
  const baseUrl = isEnabled
    ? 'https://cms.example.com/preview'
    : 'https://cms.example.com/published'

  const res = await fetch(\`\${baseUrl}/posts/\${slug}\`)
  return res.json()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/posts/[slug]/page.js"'><code>import { draftMode } from 'next/headers'

async function getPost(slug) {
  const { isEnabled } = await draftMode()
  const baseUrl = isEnabled
    ? 'https://cms.example.com/preview'
    : 'https://cms.example.com/published'

  const res = await fetch(\`\${baseUrl}/posts/\${slug}\`)
  return res.json()
}</code></pre>
<p>캐시 우회는 여전히 두 가지 지점에 적용; 포크는 어디에서 읽기를 선택합니다.</p>
<h2 id="next-steps">다음 단계</h2>
<p>Draft Mode를 사용하는 방법에 대한 자세한 내용은 API 참조를 참조하십시오.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/draft-mode">draftMode</a>: 초안 함수의 API 참조.</li>
</ul>
`,
  en: `<p><strong>Draft Mode</strong> lets editors see how draft or in-progress content will render on your site, without waiting for revalidation. While an editor is in Draft Mode, cached or pre-rendered content is bypassed, and fetched from upstream sources directly. Other visitors continue to see the cached or pre-rendered version of the page.</p>
<p>Your data-fetching code does not need to change if your CMS serves draft and published content from the same URL. Otherwise, see <a href="#/docs/app/guides/draft-mode#when-your-cms-uses-a-separate-draft-endpoint">When your CMS uses a separate draft endpoint</a>.</p>
<h2 id="what-draft-mode-does">What Draft Mode does</h2>
<p>When Draft Mode is enabled for a request:</p>
<ul>
<li><code>fetch()</code> calls skip the Next.js fetch cache and hit the network directly.</li>
<li>Components and functions inside <a href="#/docs/app/api-reference/directives/use-cache"><code>'use cache'</code></a> re-execute on every request, and their results are not saved to the cache.</li>
<li><a href="#/docs/app/api-reference/functions/unstable_cache"><code>unstable_cache</code></a> reads and writes are bypassed in the same way.</li>
<li>The page is excluded from the ISR response cache and is served with <code>Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate</code>.</li>
</ul>
<p>The effect applies whether the page is statically generated, served from cache, or revalidated through ISR.</p>
<h2 id="what-this-guide-covers">What this guide covers</h2>
<p>This guide assumes:</p>
<ul>
<li>Your headless CMS supports configurable preview URLs (most do).</li>
<li>The CMS opens a URL like <code>/api/draft?secret=XXX&amp;slug=/posts/foo</code> in a new tab when an editor clicks "Preview". The secret is a shared token; the slug is the path to preview.</li>
<li>Your Next.js app validates the secret, enables Draft Mode, and redirects to the slug.</li>
</ul>
<p>With that contract in mind, the rest of this guide walks through:</p>
<ol>
<li>Creating a Route Handler that enables Draft Mode by setting a cookie.</li>
<li>Securing that handler with the shared secret and slug from the CMS.</li>
<li>Rendering pages that read the latest draft.</li>
<li>Showing a preview banner with an exit form.</li>
</ol>
<p>Then, depending on your setup:</p>
<ul>
<li><a href="#/docs/app/guides/draft-mode#draft-mode-with-cache-components">Draft Mode with Cache Components</a> for surfacing the preview state from a <code>'use cache'</code> boundary.</li>
<li><a href="#/docs/app/guides/draft-mode#when-your-cms-uses-a-separate-draft-endpoint">When your CMS uses a separate draft endpoint</a> for branching the fetch URL on <code>isEnabled</code>.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>GET</code> is meant to be a safe, read-only method. Operations that affect future requests, like enabling Draft Mode via a cookie, should use <code>POST</code>. The entry handler uses <code>GET</code> because we're assuming a CMS preview integration: the CMS opens the URL in a new browser tab, which is a <code>GET</code> request. The exit flow in Step 4 uses <code>POST</code> (via <a href="#/docs/app/getting-started/mutating-data">Server Action</a> or <code>POST</code> Route Handler).</p>
</blockquote>
<h2 id="step-1-create-a-route-handler">Step 1: Create a Route Handler</h2>
<p>Create a <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a> that sets the Draft Mode cookie. It can have any name, for example, <code>app/api/draft/route.ts</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/draft/route.ts"'><code>import { draftMode } from 'next/headers'

export async function GET(request: Request) {
  const draft = await draftMode()
  draft.enable()
  return new Response('Draft mode is enabled')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/draft/route.js"'><code>import { draftMode } from 'next/headers'

export async function GET(request) {
  const draft = await draftMode()
  draft.enable()
  return new Response('Draft mode is enabled')
}</code></pre>
<p><code>draft.enable()</code> sets a cookie named <code>__prerender_bypass</code>. Subsequent requests that carry this cookie skip every cache layer listed above.</p>
<p>You can test this manually by visiting <code>/api/draft</code> and looking at your browser's developer tools. Notice the <code>Set-Cookie</code> response header.</p>
<p>As written, the handler is public: anyone who hits <code>/api/draft</code> enables Draft Mode for themselves. Step 2 closes that with a shared secret so only your CMS can call it.</p>
<h2 id="step-2-access-the-route-handler-from-your-headless-cms">Step 2: Access the Route Handler from your headless CMS</h2>
<blockquote>
<p>These steps assume that the headless CMS you're using supports setting <strong>custom draft URLs</strong>. If it doesn't, you can still use this method to secure your draft URLs, but you'll need to construct and access the draft URL manually. The specific steps will vary depending on which headless CMS you're using.</p>
</blockquote>
<p>To securely access the Route Handler from your headless CMS:</p>
<ol>
<li>Create a <strong>secret token string</strong> using a token generator of your choice. This secret is only known to your Next.js app and your headless CMS.</li>
<li>If your headless CMS supports setting custom draft URLs, specify a draft URL (this assumes that your Route Handler is located at <code>app/api/draft/route.ts</code>). For example:</li>
</ol>
<pre data-lang='bash title="Terminal"'><code>https://&lt;your-site&gt;/api/draft?secret=&lt;token&gt;&amp;slug=&lt;path&gt;</code></pre>
<blockquote>
<ul>
<li><code>&lt;your-site&gt;</code> should be your deployment domain.</li>
<li><code>&lt;token&gt;</code> should be replaced with the secret token you generated.</li>
<li><code>&lt;path&gt;</code> should be the path for the page that you want to view. If you want to view <code>/posts/one</code>, then you should use <code>&amp;slug=/posts/one</code>.</li>
</ul>
<p>Your headless CMS might allow you to include a variable in the draft URL so that <code>&lt;path&gt;</code> can be set dynamically based on the CMS's data like so: <code>&amp;slug=/posts/{entry.fields.slug}</code></p>
</blockquote>
<ol start="3">
<li>In your Route Handler, check that the secret matches and that the <code>slug</code> parameter exists (if not, the request should fail), call <code>draft.enable()</code> to set the cookie, then redirect the browser to the path specified by <code>slug</code>:</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/draft/route.ts"'><code>import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const secret = searchParams.get('secret')
  const slug = searchParams.get('slug')

  // This secret should only be known to this Route Handler and the CMS
  if (secret !== 'MY_SECRET_TOKEN' || !slug) {
    return new Response('Invalid token', { status: 401 })
  }

  // Verify the slug exists in the CMS before enabling Draft Mode
  const post = await getPostBySlug(slug)
  if (!post) {
    return new Response('Invalid slug', { status: 401 })
  }

  const draft = await draftMode()
  draft.enable()

  // Redirect to the path from the fetched post, not from searchParams,
  // to avoid open redirect vulnerabilities
  redirect(post.slug)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/draft/route.js"'><code>import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const secret = searchParams.get('secret')
  const slug = searchParams.get('slug')

  if (secret !== 'MY_SECRET_TOKEN' || !slug) {
    return new Response('Invalid token', { status: 401 })
  }

  const post = await getPostBySlug(slug)
  if (!post) {
    return new Response('Invalid slug', { status: 401 })
  }

  const draft = await draftMode()
  draft.enable()

  redirect(post.slug)
}</code></pre>
<p>If it succeeds, the browser is redirected to the target path with the Draft Mode cookie set.</p>
<h2 id="step-3-preview-the-draft-content">Step 3: Preview the draft content</h2>
<p>Because Draft Mode bypasses the cache automatically, your page does not need to know whether Draft Mode is on to receive fresh content. Fetch as you normally would:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/posts/[slug]/page.tsx"'><code>async function getPost(slug: string) {
  const res = await fetch(\`https://cms.example.com/posts/\${slug}\`)
  return res.json()
}

export default async function Page({ params }: PageProps&lt;'/posts/[slug]'&gt;) {
  const { slug } = await params
  const post = await getPost(slug)

  return (
    &lt;main&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;article&gt;{post.content}&lt;/article&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/posts/[slug]/page.js"'><code>async function getPost(slug) {
  const res = await fetch(\`https://cms.example.com/posts/\${slug}\`)
  return res.json()
}

export default async function Page({ params }) {
  const { slug } = await params
  const post = await getPost(slug)

  return (
    &lt;main&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;article&gt;{post.content}&lt;/article&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>When the Draft Mode cookie is present, the <code>fetch</code> above skips the Next.js fetch cache and hits your CMS for the current draft. When it is not, the same request can be served from cache as usual.</p>
<p>If your CMS uses a different URL for drafts rather than serving them from the same endpoint, see <a href="#/docs/app/guides/draft-mode#when-your-cms-uses-a-separate-draft-endpoint">When your CMS uses a separate draft endpoint</a>.</p>
<h2 id="step-4-show-a-preview-indicator">Step 4: Show a preview indicator</h2>
<p><code>isEnabled</code> is most useful as a signal to the editor: a banner that confirms they are looking at draft content, plus a way to exit. Render an indicator from your root layout so it appears on every preview page.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/preview-banner.tsx"'><code>import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

async function exitPreview() {
  'use server'
  const draft = await draftMode()
  draft.disable()
  redirect('/')
}

export async function PreviewBanner() {
  const { isEnabled } = await draftMode()
  if (!isEnabled) return null

  return (
    &lt;aside role="status"&gt;
      Preview mode is on.{' '}
      &lt;form action={exitPreview}&gt;
        &lt;button type="submit"&gt;Exit preview&lt;/button&gt;
      &lt;/form&gt;
    &lt;/aside&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/preview-banner.js"'><code>import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

async function exitPreview() {
  'use server'
  const draft = await draftMode()
  draft.disable()
  redirect('/')
}

export async function PreviewBanner() {
  const { isEnabled } = await draftMode()
  if (!isEnabled) return null

  return (
    &lt;aside role="status"&gt;
      Preview mode is on.{' '}
      &lt;form action={exitPreview}&gt;
        &lt;button type="submit"&gt;Exit preview&lt;/button&gt;
      &lt;/form&gt;
    &lt;/aside&gt;
  )
}</code></pre>
<p>Exiting Draft Mode also works with a <code>GET</code> Route Handler, but a <code>POST</code> is semantically more correct, for example via a form submitted through a <a href="#/docs/app/getting-started/mutating-data">Server Action</a> or to a <code>POST</code> Route Handler.</p>
<p>If you do use a <code>GET</code> Route Handler, trigger it from a <code>&lt;form method="GET"&gt;</code> rather than a <a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code></a>. Next.js prefetches <code>&lt;Link&gt;</code> components by default, which would clear the cookie before the editor clicks. Forms are not prefetched, regardless of method.</p>
<h2 id="draft-mode-with-cache-components">Draft Mode with Cache Components</h2>
<p>You can read <code>isEnabled</code> inside a <a href="#/docs/app/api-reference/directives/use-cache"><code>'use cache'</code></a> scope to render a preview indicator from a cached component. The cache bypass still applies, so the component re-executes with fresh data on every draft request.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/posts/[slug]/page.tsx"'><code>import { draftMode } from 'next/headers'

async function Post({ slug }: { slug: string }) {
  'use cache'

  const post = await fetch(\`https://cms.example.com/posts/\${slug}\`).then((r) =&gt;
    r.json()
  )
  const { isEnabled } = await draftMode()

  return (
    &lt;article&gt;
      {isEnabled &amp;&amp; &lt;p role="status"&gt;Draft preview&lt;/p&gt;}
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;div&gt;{post.content}&lt;/div&gt;
    &lt;/article&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/posts/[slug]/page.js"'><code>import { draftMode } from 'next/headers'

async function Post({ slug }) {
  'use cache'

  const post = await fetch(\`https://cms.example.com/posts/\${slug}\`).then((r) =&gt;
    r.json()
  )
  const { isEnabled } = await draftMode()

  return (
    &lt;article&gt;
      {isEnabled &amp;&amp; &lt;p role="status"&gt;Draft preview&lt;/p&gt;}
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;div&gt;{post.content}&lt;/div&gt;
    &lt;/article&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>draftMode().enable()</code> and <code>draftMode().disable()</code> cannot be called inside a caching directive scope; toggle Draft Mode from a <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a> or <a href="#/docs/app/getting-started/mutating-data">Server Action</a> instead.</p>
</blockquote>
<h2 id="when-your-cms-uses-a-separate-draft-endpoint">When your CMS uses a separate draft endpoint</h2>
<p>If your CMS exposes draft content at a different URL or requires different credentials, branch your fetch on <code>isEnabled</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/posts/[slug]/page.tsx"'><code>import { draftMode } from 'next/headers'

async function getPost(slug: string) {
  const { isEnabled } = await draftMode()
  const baseUrl = isEnabled
    ? 'https://cms.example.com/preview'
    : 'https://cms.example.com/published'

  const res = await fetch(\`\${baseUrl}/posts/\${slug}\`)
  return res.json()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/posts/[slug]/page.js"'><code>import { draftMode } from 'next/headers'

async function getPost(slug) {
  const { isEnabled } = await draftMode()
  const baseUrl = isEnabled
    ? 'https://cms.example.com/preview'
    : 'https://cms.example.com/published'

  const res = await fetch(\`\${baseUrl}/posts/\${slug}\`)
  return res.json()
}</code></pre>
<p>The cache bypass still applies to both branches; the fork only chooses where to read from.</p>
<h2 id="next-steps">Next Steps</h2>
<p>See the API reference for more information on how to use Draft Mode.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/draft-mode">draftMode</a>: API Reference for the draftMode function.</li>
</ul>
`
})
