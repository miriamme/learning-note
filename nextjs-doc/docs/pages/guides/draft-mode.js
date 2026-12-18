registerDocument("/docs/pages/guides/draft-mode", {
  ko: `<p>페이지 문서 및 데이터 Fetching 문서에서 <code>getStaticProps</code> 및 <code>getStaticPaths</code>를 사용하여 빌드 시간 (Static Generation)에서 페이지를 미리 렌더링하는 방법에 대해 이야기했습니다. <a href="#/docs/pages/building-your-application/routing/pages-and-layouts">↗ Pages documentation</a> <a href="#/docs/pages/building-your-application/data-fetching">↗ Data Fetching documentation</a></p>
<p>Static Generation은 headless CMS에서 페이지 fetch 데이터를 처리할 때 유용합니다. 그러나, 그것은 당신이 당신의 머리없는 CMS에 초안을 작성하고 즉시 페이지를보고 싶어 할 때 이상적이다. Next.js를 원하신다면, 이 페이지를 작성한 시점에서 요청 시간을 렌더링하고 게시된 내용 대신 초안 콘텐츠를 읽으실 수 있습니다. 다음을 원합니다.js는 이 특정 케이스에만 정적 생성을 우회합니다.</p>
<p>Next.js는 이 문제를 해결하는 Draft 모드라는 기능이 있습니다. 여기에는 사용법이 있습니다.</p>
<h2 id="step-1-create-and-access-the-api-route">1 단계 : API 경로 생성 및 액세스</h2>
<blockquote>
<p>Next.js API 루트에 익숙하지 않은 경우 API Routes 문서를 먼저 살펴보십시오. <a href="#/docs/pages/building-your-application/routing/api-routes">↗ API Routes documentation</a></p>
</blockquote>
<p>먼저 API 경로를 만듭니다. 그것은 어떤 이름이 있을 수 있습니다 - 예를 들어 <code>pages/api/draft.ts</code></p>
<p>이 API 경로에서 <code>setDraftMode</code> 응답 객체에 호출해야 합니다.</p>
<pre data-lang="js"><code>export default function handler(req, res) {
  // ...
  res.setDraftMode({ enable: true })
  // ...
}</code></pre>
<p>이 쿠키는 초안 모드를 활성화하기 위해 쿠키를 설정합니다. 이 쿠키를 포함하는 간접적 요청은 기본적으로 생성된 페이지의 동작을 변경합니다. (이 나중에 더 많은).</p>
<p>아래 API 경로를 만들고 브라우저에서 수동으로 액세스하여 수동으로 테스트를 할 수 있습니다.</p>
<pre data-lang='ts title="pages/api/draft.ts"'><code>// simple example for testing it manually from your browser.
export default function handler(req, res) {
  res.setDraftMode({ enable: true })
  res.end('Draft mode is enabled')
}</code></pre>
<p>브라우저의 개발자 도구를 열고 <code>/api/draft</code>을 방문하면 <code>Set-Cookie</code> 응답 헤더를 <code>__prerender_bypass</code>라는 쿠키로 알릴 수 있습니다.</p>
<h3 id="securely-accessing-it-from-your-headless-cms">보안을 통해 헤드리스 CMS에서</h3>
<p>연습에서, 당신은이 API 경로가 보안으로 머리없는 CMS를 호출하고 싶습니다. 특정 단계는 당신이 사용하는 머리없는 CMS에 따라 다를 것입니다, 그러나 여기에 당신이 걸릴 수있는 몇 가지 일반적인 단계입니다.</p>
<p>이 단계는 사용자 정의 초안 URL을 설정하는 데 도움이되는 헤더리스 CMS를 가정합니다. 그렇지 않으면, 당신은 여전히이 방법을 사용하여 초안 URL을 보안 할 수 있습니다, 그러나 당신은 수동 초안 URL을 구축하고 액세스해야 합니다.</p>
<p>먼저, 토큰 생성기를 사용하여 비밀 토큰 문자열을 만들 수 있어야 합니다. 이 비밀은 Next.js 앱과 여러분의 헤드리스 CMS에서만 알려집니다. 이 비밀은 접근 초안 URL에서 CMS에 액세스하지 않는 사람들을 방지합니다.</p>
<p>두 번째, 당신의 머리없는 CMS 설정 사용자 정의 초안 URL을 지원, 초안 URL로 다음을 지정. 이 가정은 당신의 초안 API 경로가 <code>pages/api/draft.ts</code>에 위치한다는 것을 가정합니다.</p>
<pre data-lang='bash title="Terminal"'><code>https://&lt;your-site&gt;/api/draft?secret=&lt;token&gt;&amp;slug=&lt;path&gt;</code></pre>
<ul>
<li><code>&lt;your-site&gt;</code>은 배포 도메인이어야 합니다.</li>
<li><code>&lt;token&gt;</code>은 생성된 비밀 토큰으로 대체되어야 합니다.</li>
<li><code>&lt;path&gt;</code>은 볼 수있는 페이지의 경로가 있어야한다. <code>/posts/foo</code>를보고 싶다면 <code>&amp;slug=/posts/foo</code>을 사용해야 합니다.</li>
</ul>
<p>당신의 headless CMS는 <code>&lt;path&gt;</code>이 CMS의 데이터를 다음과 같이 동적으로 설정할 수 있도록 초안 URL에서 변수를 포함 할 수 있도록 허용 할 수 있습니다 : <code>&amp;slug=/posts/{entry.fields.slug}</code></p>
<p>마지막으로, 초안 API 경로:</p>
<ul>
<li>비밀 일치와 <code>slug</code> 매개 변수가 존재한다는 것을 확인 (하지 않은 경우, 요청은 실패해야 합니다).</li>
<li></li>
<li><code>res.setDraftMode</code>을 호출합니다.</li>
<li>그런 다음 <code>slug</code>에 의해 지정된 경로로 브라우저를 리디렉션합니다. (다음 예는 307 리디렉션을 사용합니다). <a href="https://developer.mozilla.org/docs/Web/HTTP/Status/307">↗ 307 redirect</a></li>
</ul>
<pre data-lang="js"><code>export default async (req, res) =&gt; {
  // Check the secret and next parameters
  // This secret should only be known to this API route and the CMS
  if (req.query.secret !== 'MY_SECRET_TOKEN' || !req.query.slug) {
    return res.status(401).json({ message: 'Invalid token' })
  }

  // Fetch the headless CMS to check if the provided \`slug\` exists
  // getPostBySlug would implement the required fetching logic to the headless CMS
  const post = await getPostBySlug(req.query.slug)

  // If the slug doesn't exist prevent draft mode from being enabled
  if (!post) {
    return res.status(401).json({ message: 'Invalid slug' })
  }

  // Enable Draft Mode by setting the cookie
  res.setDraftMode({ enable: true })

  // Redirect to the path from the fetched post
  // We don't redirect to req.query.slug as that might lead to open redirect vulnerabilities
  res.redirect(post.slug)
}</code></pre>
<p>성공하면 브라우저가 초안 모드 쿠키를 볼 수있는 경로로 리디렉션됩니다.</p>
<h2 id="step-2-update-getstaticprops">단계 2: <code>getStaticProps</code> 업데이트</h2>
<p>다음 단계는 <code>getStaticProps</code>을 업데이트하여 초안 모드를 지원합니다.</p>
<p>쿠키 세트 (<code>res.setDraftMode</code>)를 가진 <code>getStaticProps</code>가 있는 페이지를 요청하면 <code>getStaticProps</code>가 요청 시간에 호출됩니다 (구조 시간에서 상향).</p>
<p>또한 <code>context.draftMode</code>가 <code>true</code>일 경우 <code>context</code> 객체로 호출됩니다.</p>
<pre data-lang="js"><code>export async function getStaticProps(context) {
  if (context.draftMode) {
    // dynamic data
  }
}</code></pre>
<p>우리는 초안 API 경로에서 <code>res.setDraftMode</code>을 사용하므로 <code>context.draftMode</code>는 <code>true</code>가 될 것입니다.</p>
<p><code>getStaticPaths</code>을 사용한다면 <code>context.params</code>도 사용할 수 있습니다.</p>
<h3 id="fetch-draft-data">Fetch 초안 데이터</h3>
<p><code>getStaticProps</code>을 <code>context.draftMode</code>에 따라 다른 데이터를 태치할 수 있습니다.</p>
<p>예를 들어, headless CMS는 초안 게시물에 대한 다른 API 엔드포인트가있을 수 있습니다. 이렇게하면 아래 URL을 API 엔드포인트 URL을 수정할 수 있습니다.</p>
<pre data-lang="js"><code>export async function getStaticProps(context) {
  const url = context.draftMode
    ? 'https://draft.example.com'
    : 'https://production.example.com'
  const res = await fetch(url)
  // ...
}</code></pre>
<p>그게 다야! 만약 당신이 당신의 headless CMS에서 초안 API 경로 (비밀과 슬러그에)에 접근하거나 수동으로, 당신은 지금 초안 내용을 볼 수 있어야 합니다. 게시없이 초안을 업데이트하면 초안을 볼 수 있어야합니다.</p>
<p>이 헤더리스 CMS 또는 수동으로 액세스할 수 있는 초안 URL로 설정하면 초안을 볼 수 있어야 합니다.</p>
<pre data-lang='bash title="Terminal"'><code>https://&lt;your-site&gt;/api/draft?secret=&lt;token&gt;&amp;slug=&lt;path&gt;</code></pre>
<h2 id="more-details">더 많은 세부 사항</h2>
<h3 id="clear-the-draft-mode-cookie">Draft 모드 쿠키를 삭제</h3>
<p>기본적으로 브라우저가 닫을 때 Draft Mode session이 종료됩니다.</p>
<p>Draft Mode Cookies를 수동으로 정리하려면 <code>setDraftMode({ enable: false })</code>을 호출하는 API 경로 만들기:</p>
<pre data-lang='ts title="pages/api/disable-draft.ts"'><code>export default function handler(req, res) {
  res.setDraftMode({ enable: false })
}</code></pre>
<p>그런 다음 API 루트를 호출하려면 <code>/api/disable-draft</code>에 요청을 보냅니다. <a href="#/docs/pages/api-reference/components/link">next/link</a>를 사용하여이 루트를 호출하면 실수로 prefetch에 쿠키를 삭제하는 <code>prefetch={false}</code>를 통과해야 합니다.</p>
<h3 id="works-with-getserversideprops"><code>getServerSideProps</code>과 함께 작동합니다.</h3>
<p>Draft Mode는 <code>getServerSideProps</code>와 함께 작동하며 <a href="#/docs/pages/api-reference/functions/get-server-side-props#context-parameter">context</a> 객체의 초안Mode 키로 사용할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>Cache-Control</code> 헤더를 설정하지 않아 Draft Mode를 사용할 때 우회할 수 없습니다. 대신 <a href="#/docs/pages/guides/incremental-static-regeneration">ISR</a>을 사용하는 것이 좋습니다.</p>
</blockquote>
<h3 id="works-with-api-routes">API 루트로 작동</h3>
<p>API Routes는 요청 객체에 <code>draftMode</code>에 액세스 할 것입니다. 예를 들어:</p>
<pre data-lang="js"><code>export default function myApiRoute(req, res) {
  if (req.draftMode) {
    // get draft data
  }
}</code></pre>
<h3 id="unique-per-next-build"><code>next build</code> 당 고유</h3>
<p>새로운 우회 쿠키 값은 <code>next build</code>을 실행하는 때마다 생성됩니다.</p>
<p>이로 인해 우회 쿠키가 추측 할 수 없습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Draft Mode를 로컬로 테스트하려면 브라우저가 타사 쿠키 및 로컬 스토리지 액세스를 허용해야 합니다.</p>
</blockquote>
`,
  en: `<p>In the <a href="#/docs/pages/building-your-application/routing/pages-and-layouts">Pages documentation</a> and the <a href="#/docs/pages/building-your-application/data-fetching">Data Fetching documentation</a>, we talked about how to prerender a page at build time (<strong>Static Generation</strong>) using <code>getStaticProps</code> and <code>getStaticPaths</code>.</p>
<p>Static Generation is useful when your pages fetch data from a headless CMS. However, it’s not ideal when you’re writing a draft on your headless CMS and want to view the draft immediately on your page. You’d want Next.js to render these pages at <strong>request time</strong> instead of build time and fetch the draft content instead of the published content. You’d want Next.js to bypass Static Generation only for this specific case.</p>
<p>Next.js has a feature called <strong>Draft Mode</strong> which solves this problem. Here are instructions on how to use it.</p>
<h2 id="step-1-create-and-access-the-api-route">Step 1: Create and access the API route</h2>
<blockquote>
<p>Take a look at the <a href="#/docs/pages/building-your-application/routing/api-routes">API Routes documentation</a> first if you’re not familiar with Next.js API Routes.</p>
</blockquote>
<p>First, create the <strong>API route</strong>. It can have any name - e.g. <code>pages/api/draft.ts</code></p>
<p>In this API route, you need to call <code>setDraftMode</code> on the response object.</p>
<pre data-lang="js"><code>export default function handler(req, res) {
  // ...
  res.setDraftMode({ enable: true })
  // ...
}</code></pre>
<p>This will set a <strong>cookie</strong> to enable draft mode. Subsequent requests containing this cookie will trigger <strong>Draft Mode</strong> changing the behavior for statically generated pages (more on this later).</p>
<p>You can test this manually by creating an API route like below and accessing it from your browser manually:</p>
<pre data-lang='ts title="pages/api/draft.ts"'><code>// simple example for testing it manually from your browser.
export default function handler(req, res) {
  res.setDraftMode({ enable: true })
  res.end('Draft mode is enabled')
}</code></pre>
<p>If you open your browser’s developer tools and visit <code>/api/draft</code>, you’ll notice a <code>Set-Cookie</code> response header with a cookie named <code>__prerender_bypass</code>.</p>
<h3 id="securely-accessing-it-from-your-headless-cms">Securely accessing it from your Headless CMS</h3>
<p>In practice, you’d want to call this API route <em>securely</em> from your headless CMS. The specific steps will vary depending on which headless CMS you’re using, but here are some common steps you could take.</p>
<p>These steps assume that the headless CMS you’re using supports setting <strong>custom draft URLs</strong>. If it doesn’t, you can still use this method to secure your draft URLs, but you’ll need to construct and access the draft URL manually.</p>
<p><strong>First</strong>, you should create a <strong>secret token string</strong> using a token generator of your choice. This secret will only be known by your Next.js app and your headless CMS. This secret prevents people who don’t have access to your CMS from accessing draft URLs.</p>
<p><strong>Second</strong>, if your headless CMS supports setting custom draft URLs, specify the following as the draft URL. This assumes that your draft API route is located at <code>pages/api/draft.ts</code>.</p>
<pre data-lang='bash title="Terminal"'><code>https://&lt;your-site&gt;/api/draft?secret=&lt;token&gt;&amp;slug=&lt;path&gt;</code></pre>
<ul>
<li><code>&lt;your-site&gt;</code> should be your deployment domain.</li>
<li><code>&lt;token&gt;</code> should be replaced with the secret token you generated.</li>
<li><code>&lt;path&gt;</code> should be the path for the page that you want to view. If you want to view <code>/posts/foo</code>, then you should use <code>&amp;slug=/posts/foo</code>.</li>
</ul>
<p>Your headless CMS might allow you to include a variable in the draft URL so that <code>&lt;path&gt;</code> can be set dynamically based on the CMS’s data like so: <code>&amp;slug=/posts/{entry.fields.slug}</code></p>
<p><strong>Finally</strong>, in the draft API route:</p>
<ul>
<li>Check that the secret matches and that the <code>slug</code> parameter exists (if not, the request should fail).</li>
<li></li>
<li>Call <code>res.setDraftMode</code>.</li>
<li>Then redirect the browser to the path specified by <code>slug</code>. (The following example uses a <a href="https://developer.mozilla.org/docs/Web/HTTP/Status/307">307 redirect</a>).</li>
</ul>
<pre data-lang="js"><code>export default async (req, res) =&gt; {
  // Check the secret and next parameters
  // This secret should only be known to this API route and the CMS
  if (req.query.secret !== 'MY_SECRET_TOKEN' || !req.query.slug) {
    return res.status(401).json({ message: 'Invalid token' })
  }

  // Fetch the headless CMS to check if the provided \`slug\` exists
  // getPostBySlug would implement the required fetching logic to the headless CMS
  const post = await getPostBySlug(req.query.slug)

  // If the slug doesn't exist prevent draft mode from being enabled
  if (!post) {
    return res.status(401).json({ message: 'Invalid slug' })
  }

  // Enable Draft Mode by setting the cookie
  res.setDraftMode({ enable: true })

  // Redirect to the path from the fetched post
  // We don't redirect to req.query.slug as that might lead to open redirect vulnerabilities
  res.redirect(post.slug)
}</code></pre>
<p>If it succeeds, then the browser will be redirected to the path you want to view with the draft mode cookie.</p>
<h2 id="step-2-update-getstaticprops">Step 2: Update <code>getStaticProps</code></h2>
<p>The next step is to update <code>getStaticProps</code> to support draft mode.</p>
<p>If you request a page which has <code>getStaticProps</code> with the cookie set (via <code>res.setDraftMode</code>), then <code>getStaticProps</code> will be called at <strong>request time</strong> (instead of at build time).</p>
<p>Furthermore, it will be called with a <code>context</code> object where <code>context.draftMode</code> will be <code>true</code>.</p>
<pre data-lang="js"><code>export async function getStaticProps(context) {
  if (context.draftMode) {
    // dynamic data
  }
}</code></pre>
<p>We used <code>res.setDraftMode</code> in the draft API route, so <code>context.draftMode</code> will be <code>true</code>.</p>
<p>If you’re also using <code>getStaticPaths</code>, then <code>context.params</code> will also be available.</p>
<h3 id="fetch-draft-data">Fetch draft data</h3>
<p>You can update <code>getStaticProps</code> to fetch different data based on <code>context.draftMode</code>.</p>
<p>For example, your headless CMS might have a different API endpoint for draft posts. If so, you can modify the API endpoint URL like below:</p>
<pre data-lang="js"><code>export async function getStaticProps(context) {
  const url = context.draftMode
    ? 'https://draft.example.com'
    : 'https://production.example.com'
  const res = await fetch(url)
  // ...
}</code></pre>
<p>That’s it! If you access the draft API route (with <code>secret</code> and <code>slug</code>) from your headless CMS or manually, you should now be able to see the draft content. And if you update your draft without publishing, you should be able to view the draft.</p>
<p>Set this as the draft URL on your headless CMS or access manually, and you should be able to see the draft.</p>
<pre data-lang='bash title="Terminal"'><code>https://&lt;your-site&gt;/api/draft?secret=&lt;token&gt;&amp;slug=&lt;path&gt;</code></pre>
<h2 id="more-details">More Details</h2>
<h3 id="clear-the-draft-mode-cookie">Clear the Draft Mode cookie</h3>
<p>By default, the Draft Mode session ends when the browser is closed.</p>
<p>To clear the Draft Mode cookie manually, create an API route that calls <code>setDraftMode({ enable: false })</code>:</p>
<pre data-lang='ts title="pages/api/disable-draft.ts"'><code>export default function handler(req, res) {
  res.setDraftMode({ enable: false })
}</code></pre>
<p>Then, send a request to <code>/api/disable-draft</code> to invoke the API Route. If calling this route using <a href="#/docs/pages/api-reference/components/link"><code>next/link</code></a>, you must pass <code>prefetch={false}</code> to prevent accidentally deleting the cookie on prefetch.</p>
<h3 id="works-with-getserversideprops">Works with <code>getServerSideProps</code></h3>
<p>Draft Mode works with <code>getServerSideProps</code>, and is available as a <code>draftMode</code> key in the <a href="#/docs/pages/api-reference/functions/get-server-side-props#context-parameter"><code>context</code></a> object.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You shouldn't set the <code>Cache-Control</code> header when using Draft Mode because it cannot be bypassed. Instead, we recommend using <a href="#/docs/pages/guides/incremental-static-regeneration">ISR</a>.</p>
</blockquote>
<h3 id="works-with-api-routes">Works with API Routes</h3>
<p>API Routes will have access to <code>draftMode</code> on the request object. For example:</p>
<pre data-lang="js"><code>export default function myApiRoute(req, res) {
  if (req.draftMode) {
    // get draft data
  }
}</code></pre>
<h3 id="unique-per-next-build">Unique per <code>next build</code></h3>
<p>A new bypass cookie value will be generated each time you run <code>next build</code>.</p>
<p>This ensures that the bypass cookie can’t be guessed.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>To test Draft Mode locally over HTTP, your browser will need to allow third-party cookies and local storage access.</p>
</blockquote>
`
})
