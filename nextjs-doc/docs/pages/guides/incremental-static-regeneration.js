registerDocument("/docs/pages/guides/incremental-static-regeneration", {
  ko: `<p>예제</p>
<ul>
<li><a href="https://vercel.com/templates/next.js/nextjs-commerce">Next.js 상업적</a></li>
<li><a href="https://on-demand-isr.vercel.app">On-Demand ISR</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/next-forms">Next.js 양식</a></li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>이 가이드는 캐시 컴포넌트없이 ISR을 다룹니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>을 사용하는 경우 대신 캐시 컴포넌트와 ISR을 참조하십시오. <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">↗ ISR with Cache Components</a></p>
</blockquote>
<p>Incremental Static Regeneration (ISR)는 다음과 같은 기능을 제공합니다.</p>
<ul>
<li>전체 사이트를 재건축하지 않고 정적 콘텐츠를 업데이트</li>
<li>prerendered, 대부분의 요청에 대한 정적 페이지에 의해 서버 부하를 줄임</li>
<li>적절한 <code>cache-control</code> 헤더를 자동으로 페이지에 추가</li>
<li>긴 <code>next build</code> 번없이 콘텐츠 페이지의 대량 처리</li>
</ul>
<p>최소 예입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/blog/[id].tsx"'><code>import type { GetStaticPaths, GetStaticProps } from 'next'

interface Post {
  id: string
  title: string
  content: string
}

interface Props {
  post: Post
}

export const getStaticPaths: GetStaticPaths = async () =&gt; {
  const posts = await fetch('https://api.vercel.app/blog').then((res) =&gt;
    res.json()
  )
  const paths = posts.map((post: Post) =&gt; ({
    params: { id: String(post.id) },
  }))

  return { paths, fallback: 'blocking' }
}

export const getStaticProps: GetStaticProps&lt;Props&gt; = async ({
  params,
}: {
  params: { id: string }
}) =&gt; {
  const post = await fetch(\`https://api.vercel.app/blog/\${params.id}\`).then(
    (res) =&gt; res.json()
  )

  return {
    props: { post },
    // Next.js will invalidate the cache when a
    // request comes in, at most once every 60 seconds.
    revalidate: 60,
  }
}

export default function Page({ post }: Props) {
  return (
    &lt;main&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/blog/[id].jsx"'><code>export async function getStaticPaths() {
  const posts = await fetch('https://api.vercel.app/blog').then((res) =&gt;
    res.json()
  )
  const paths = posts.map((post) =&gt; ({
    params: { id: post.id },
  }))

  return { paths, fallback: 'blocking' }
}

export async function getStaticProps({ params }) {
  const post = await fetch(\`https://api.vercel.app/blog/\${params.id}\`).then(
    (res) =&gt; res.json()
  )

  return {
    props: { post },
    // Next.js will invalidate the cache when a
    // request comes in, at most once every 60 seconds.
    revalidate: 60,
  }
}

export default function Page({ post }) {
  return (
    &lt;main&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>다음과 같은 예제가 어떻게 작동했는지</p>
<ol>
<li><code>next build</code> 중 모든 알려진 블로그 게시물이 생성됩니다.</li>
<li>이 페이지에 만든 모든 요청 (예 : <code>/blog/1</code>)는 캐시 및 즉석입니다.</li>
<li>60 초가 지나갔을 때, 다음 요청은 여전히 캐시된 (현재 stale) 페이지를 반환합니다.</li>
<li>캐시는 유효하지 않고 페이지의 새로운 버전은 배경에서 생성됩니다.</li>
<li>일단 생성되면, 다음 요청은 업데이트된 페이지를 반환하고 후속 요청을 캐시합니다.</li>
<li><code>/blog/26</code>이 요청되면 페이지가 주문한 상태로 생성됩니다. 이 동작은 다른 <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-false">fallback</a> 값을 사용하여 변경할 수 있습니다. 그러나 포스트가 존재하지 않는 경우 404가 반환됩니다.</li>
</ol>
<h2 id="reference">레퍼런스</h2>
<h3 id="functions">함수</h3>
<ul>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a></li>
<li><a href="#/docs/pages/building-your-application/routing/api-routes#response-helpers"><code>res.revalidate</code></a></li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="on-demand-validation-with-resrevalidate"><code>res.revalidate()</code>로 주문형 유효성 검사</h3>
<p>재검증의 더 정확한 방법을 위해 <code>res.revalidate</code>을 사용하여 API 라우터에서 새 페이지를 생성하십시오.</p>
<p>예를 들어, 이 API 루트는 <code>/api/revalidate?secret=&lt;token&gt;</code>에서 주어진 블로그 게시물을 다시 유효하게 호출 할 수 있습니다. 다음에 알려진 비밀 토큰을 만듭니다. 이 비밀은 유효성 API 루트에 대한 무단 액세스를 방지하기 위해 사용될 것입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/revalidate.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Check for secret to confirm this is a valid request
  if (req.query.secret !== process.env.MY_SECRET_TOKEN) {
    return res.status(401).json({ message: 'Invalid token' })
  }

  try {
    // This should be the actual path not a rewritten path
    // e.g. for "/posts/[id]" this should be "/posts/1"
    await res.revalidate('/posts/1')
    return res.json({ revalidated: true })
  } catch (err) {
    // If there was an error, Next.js will continue
    // to show the last successfully generated page
    return res.status(500).send('Error revalidating')
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/revalidate.js"'><code>export default async function handler(req, res) {
  // Check for secret to confirm this is a valid request
  if (req.query.secret !== process.env.MY_SECRET_TOKEN) {
    return res.status(401).json({ message: 'Invalid token' })
  }

  try {
    // This should be the actual path not a rewritten path
    // e.g. for "/posts/[id]" this should be "/posts/1"
    await res.revalidate('/posts/1')
    return res.json({ revalidated: true })
  } catch (err) {
    // If there was an error, Next.js will continue
    // to show the last successfully generated page
    return res.status(500).send('Error revalidating')
  }
}</code></pre>
<p>주문한 재 유효성을 사용하는 경우, <code>getStaticProps</code> 내부의 재 유효 시간을 지정할 필요가 없습니다. Next.js는 <code>false</code> (재효 없음)의 기본값을 사용하고 <code>res.revalidate()</code>가 호출될 때 반드시 페이지에 다시 유효하게 재검증합니다.</p>
<h3 id="handling-uncaught-exceptions">Handling uncaught exceptions</h3>
<p><code>getStaticProps</code> 내부의 오류가 발생하면 배경 재생을 처리하거나 오류를 수동으로 던질 때, 마지막으로 성공적으로 생성 된 페이지가 계속 표시됩니다. 다음 후속 요청에서 Next.js는 <code>getStaticProps</code>을 호출합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/blog/[id].tsx"'><code>import type { GetStaticProps } from 'next'

interface Post {
  id: string
  title: string
  content: string
}

interface Props {
  post: Post
}

export const getStaticProps: GetStaticProps&lt;Props&gt; = async ({
  params,
}: {
  params: { id: string }
}) =&gt; {
  // If this request throws an uncaught error, Next.js will
  // not invalidate the currently shown page and
  // retry getStaticProps on the next request.
  const res = await fetch(\`https://api.vercel.app/blog/\${params.id}\`)
  const post: Post = await res.json()

  if (!res.ok) {
    // If there is a server error, you might want to
    // throw an error instead of returning so that the cache is not updated
    // until the next successful request.
    throw new Error(\`Failed to fetch posts, received status \${res.status}\`)
  }

  return {
    props: { post },
    // Next.js will invalidate the cache when a
    // request comes in, at most once every 60 seconds.
    revalidate: 60,
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/blog/[id].jsx"'><code>export async function getStaticProps({ params }) {
  // If this request throws an uncaught error, Next.js will
  // not invalidate the currently shown page and
  // retry getStaticProps on the next request.
  const res = await fetch(\`https://api.vercel.app/blog/\${params.id}\`)
  const post = await res.json()

  if (!res.ok) {
    // If there is a server error, you might want to
    // throw an error instead of returning so that the cache is not updated
    // until the next successful request.
    throw new Error(\`Failed to fetch posts, received status \${res.status}\`)
  }

  return {
    props: { post },
    // Next.js will invalidate the cache when a
    // request comes in, at most once every 60 seconds.
    revalidate: 60,
  }
}</code></pre>
<h3 id="customizing-the-cache-location">캐시 위치를 사용자 정의</h3>
<p>다음을 구성할 수 있습니다.js 캐시 위치 persist 캐시 페이지 및 데이터는 내구성 스토리지에 캐시, 또는 다음의 여러 컨테이너 또는 인스턴스를 통해 캐시를 공유 할 수 있습니다. 자세히 알아보기. <a href="#/docs/app/guides/self-hosting#caching-and-isr">↗ 더 알아보기</a></p>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="debugging-cached-data-in-local-development">로컬 개발에서 캐시 된 데이터 디버깅</h3>
<p><code>fetch</code> API를 사용한다면, 요청이 캐시되거나 uncached인지 이해하기 위해 추가 <code>logging</code>를 추가할 수 있습니다. <code>logging</code> 옵션에 대해 자세히 알아보세요. <a href="#/docs/app/api-reference/config/next-config-js/logging">↗ Learn more about the logging option</a></p>
<pre data-lang='jsx title="next.config.js"'><code>module.exports = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
}</code></pre>
<h3 id="verifying-correct-production-behavior">올바른 생산 행동</h3>
<p>페이지를 확인하려면 제대로 생산에서 캐시되고 재검증됩니다. <code>next build</code>을 실행하여 로컬로 테스트 할 수 있으며 <code>next start</code>는 생산 Next.js 서버를 실행합니다.</p>
<p>이 작업을 수행 할 수 있습니다 ISR 행동을 테스트 할 때 생산 환경에서 작업. 더 디버깅을 위해, <code>.env</code> 파일에 다음 환경 변수를 추가 :</p>
<pre data-lang='bash title=".env"'><code>NEXT_PRIVATE_DEBUG_CACHE=1</code></pre>
<p>이 다음에.js 서버 콘솔 로그 ISR 캐시가 표시되고 놓습니다. <code>next build</code> 중에 생성된 페이지와 페이지가 업데이트된 경로가 업데이트된지 확인하기 위해 출력을 검사할 수 있습니다.</p>
<h2 id="caveats">동굴</h2>
<ul>
<li>ISR은 Node.js 런타임(default)을 사용할 때만 지원됩니다.</li>
<li>ISR은 정적 내보내기을 만들 때 지원되지 않습니다. <a href="#/docs/app/guides/static-exports">↗ Static Export</a></li>
<li>프록시는 주문형 ISR 요청을 위해 실행되지 않습니다. 프록시에서 경로를 다시 작성하거나 논리를 의미하지 않습니다. 정확한 경로가 다시 유효하게 유지됩니다. 예를 들어, <code>/post/1</code> 대신 rewritten <code>/post-1</code>.</li>
</ul>
<h2 id="platform-support">플랫폼 지원</h2>
<table>
<thead>
<tr>
<th>Deployment Option</th>
<th>지원</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/getting-started/deploying#nodejs-server">Node.js 서버에서</a></td>
<td>예</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#docker">Docker 컨테이너</a></td>
<td>예</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#static-export">Static export</a></td>
<td>이름 *</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#adapters">어댑터</a></td>
<td>Platform-specific</td>
</tr>
</tbody></table>
<p>다음을 실행할 때 ISR을 구성하는 방법을 알아보세요.js. <a href="#/docs/app/guides/self-hosting#caching-and-isr">↗ configure ISR</a></p>
<h2 id="version-history">버전의 역사</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v14.1.0</code></td>
<td>관례 <code>cacheHandler</code>는 안정되어 있습니다.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td>App Router가 도입되었습니다.</td>
</tr>
<tr>
<td><code>v12.2.0</code></td>
<td>페이지 라우터: On-Demand ISR은 안정</td>
</tr>
<tr>
<td><code>v12.0.0</code></td>
<td>페이지 라우터: <a href="https://nextjs.org/blog/next-12#bot-aware-isr-fallback">Bot-aware ISR fallback</a> 추가.</td>
</tr>
<tr>
<td><code>v9.5.0</code></td>
<td>페이지 라우터: Stable ISR 도입. <a href="https://nextjs.org/blog/next-9-5">↗ Stable ISR introduced</a></td>
</tr>
</tbody></table>
`,
  en: `<p><strong>Examples</strong></p>
<ul>
<li><a href="https://vercel.com/templates/next.js/nextjs-commerce">Next.js Commerce</a></li>
<li><a href="https://on-demand-isr.vercel.app">On-Demand ISR</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/next-forms">Next.js Forms</a></li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This guide covers ISR without Cache Components. If you are using <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a>, see <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a> instead.</p>
</blockquote>
<p>Incremental Static Regeneration (ISR) enables you to:</p>
<ul>
<li>Update static content without rebuilding the entire site</li>
<li>Reduce server load by serving prerendered, static pages for most requests</li>
<li>Ensure proper <code>cache-control</code> headers are automatically added to pages</li>
<li>Handle large amounts of content pages without long <code>next build</code> times</li>
</ul>
<p>Here's a minimal example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/blog/[id].tsx"'><code>import type { GetStaticPaths, GetStaticProps } from 'next'

interface Post {
  id: string
  title: string
  content: string
}

interface Props {
  post: Post
}

export const getStaticPaths: GetStaticPaths = async () =&gt; {
  const posts = await fetch('https://api.vercel.app/blog').then((res) =&gt;
    res.json()
  )
  const paths = posts.map((post: Post) =&gt; ({
    params: { id: String(post.id) },
  }))

  return { paths, fallback: 'blocking' }
}

export const getStaticProps: GetStaticProps&lt;Props&gt; = async ({
  params,
}: {
  params: { id: string }
}) =&gt; {
  const post = await fetch(\`https://api.vercel.app/blog/\${params.id}\`).then(
    (res) =&gt; res.json()
  )

  return {
    props: { post },
    // Next.js will invalidate the cache when a
    // request comes in, at most once every 60 seconds.
    revalidate: 60,
  }
}

export default function Page({ post }: Props) {
  return (
    &lt;main&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/blog/[id].jsx"'><code>export async function getStaticPaths() {
  const posts = await fetch('https://api.vercel.app/blog').then((res) =&gt;
    res.json()
  )
  const paths = posts.map((post) =&gt; ({
    params: { id: post.id },
  }))

  return { paths, fallback: 'blocking' }
}

export async function getStaticProps({ params }) {
  const post = await fetch(\`https://api.vercel.app/blog/\${params.id}\`).then(
    (res) =&gt; res.json()
  )

  return {
    props: { post },
    // Next.js will invalidate the cache when a
    // request comes in, at most once every 60 seconds.
    revalidate: 60,
  }
}

export default function Page({ post }) {
  return (
    &lt;main&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>Here's how this example works:</p>
<ol>
<li>During <code>next build</code>, all known blog posts are generated</li>
<li>All requests made to these pages (e.g. <code>/blog/1</code>) are cached and instantaneous</li>
<li>After 60 seconds has passed, the next request will still return the cached (now stale) page</li>
<li>The cache is invalidated and a new version of the page begins generating in the background</li>
<li>Once generated successfully, the next request will return the updated page and cache it for subsequent requests</li>
<li>If <code>/blog/26</code> is requested, and it exists, the page will be generated on-demand. This behavior can be changed by using a different <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-false">fallback</a> value. However, if the post does not exist, then 404 is returned.</li>
</ol>
<h2 id="reference">Reference</h2>
<h3 id="functions">Functions</h3>
<ul>
<li><a href="#/docs/pages/building-your-application/data-fetching/get-static-props"><code>getStaticProps</code></a></li>
<li><a href="#/docs/pages/building-your-application/routing/api-routes#response-helpers"><code>res.revalidate</code></a></li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="on-demand-validation-with-resrevalidate">On-demand validation with <code>res.revalidate()</code></h3>
<p>For a more precise method of revalidation, use <code>res.revalidate</code> to generate a new page on-demand from an API Router.</p>
<p>For example, this API Route can be called at <code>/api/revalidate?secret=&lt;token&gt;</code> to revalidate a given blog post. Create a secret token only known by your Next.js app. This secret will be used to prevent unauthorized access to the revalidation API Route.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/revalidate.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Check for secret to confirm this is a valid request
  if (req.query.secret !== process.env.MY_SECRET_TOKEN) {
    return res.status(401).json({ message: 'Invalid token' })
  }

  try {
    // This should be the actual path not a rewritten path
    // e.g. for "/posts/[id]" this should be "/posts/1"
    await res.revalidate('/posts/1')
    return res.json({ revalidated: true })
  } catch (err) {
    // If there was an error, Next.js will continue
    // to show the last successfully generated page
    return res.status(500).send('Error revalidating')
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/revalidate.js"'><code>export default async function handler(req, res) {
  // Check for secret to confirm this is a valid request
  if (req.query.secret !== process.env.MY_SECRET_TOKEN) {
    return res.status(401).json({ message: 'Invalid token' })
  }

  try {
    // This should be the actual path not a rewritten path
    // e.g. for "/posts/[id]" this should be "/posts/1"
    await res.revalidate('/posts/1')
    return res.json({ revalidated: true })
  } catch (err) {
    // If there was an error, Next.js will continue
    // to show the last successfully generated page
    return res.status(500).send('Error revalidating')
  }
}</code></pre>
<p>If you are using on-demand revalidation, you do not need to specify a <code>revalidate</code> time inside of <code>getStaticProps</code>. Next.js will use the default value of <code>false</code> (no revalidation) and only revalidate the page on-demand when <code>res.revalidate()</code> is called.</p>
<h3 id="handling-uncaught-exceptions">Handling uncaught exceptions</h3>
<p>If there is an error inside <code>getStaticProps</code> when handling background regeneration, or you manually throw an error, the last successfully generated page will continue to show. On the next subsequent request, Next.js will retry calling <code>getStaticProps</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/blog/[id].tsx"'><code>import type { GetStaticProps } from 'next'

interface Post {
  id: string
  title: string
  content: string
}

interface Props {
  post: Post
}

export const getStaticProps: GetStaticProps&lt;Props&gt; = async ({
  params,
}: {
  params: { id: string }
}) =&gt; {
  // If this request throws an uncaught error, Next.js will
  // not invalidate the currently shown page and
  // retry getStaticProps on the next request.
  const res = await fetch(\`https://api.vercel.app/blog/\${params.id}\`)
  const post: Post = await res.json()

  if (!res.ok) {
    // If there is a server error, you might want to
    // throw an error instead of returning so that the cache is not updated
    // until the next successful request.
    throw new Error(\`Failed to fetch posts, received status \${res.status}\`)
  }

  return {
    props: { post },
    // Next.js will invalidate the cache when a
    // request comes in, at most once every 60 seconds.
    revalidate: 60,
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/blog/[id].jsx"'><code>export async function getStaticProps({ params }) {
  // If this request throws an uncaught error, Next.js will
  // not invalidate the currently shown page and
  // retry getStaticProps on the next request.
  const res = await fetch(\`https://api.vercel.app/blog/\${params.id}\`)
  const post = await res.json()

  if (!res.ok) {
    // If there is a server error, you might want to
    // throw an error instead of returning so that the cache is not updated
    // until the next successful request.
    throw new Error(\`Failed to fetch posts, received status \${res.status}\`)
  }

  return {
    props: { post },
    // Next.js will invalidate the cache when a
    // request comes in, at most once every 60 seconds.
    revalidate: 60,
  }
}</code></pre>
<h3 id="customizing-the-cache-location">Customizing the cache location</h3>
<p>You can configure the Next.js cache location if you want to persist cached pages and data to durable storage, or share the cache across multiple containers or instances of your Next.js application. <a href="#/docs/app/guides/self-hosting#caching-and-isr">Learn more</a>.</p>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="debugging-cached-data-in-local-development">Debugging cached data in local development</h3>
<p>If you are using the <code>fetch</code> API, you can add additional logging to understand which requests are cached or uncached. <a href="#/docs/app/api-reference/config/next-config-js/logging">Learn more about the <code>logging</code> option</a>.</p>
<pre data-lang='jsx title="next.config.js"'><code>module.exports = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
}</code></pre>
<h3 id="verifying-correct-production-behavior">Verifying correct production behavior</h3>
<p>To verify your pages are cached and revalidated correctly in production, you can test locally by running <code>next build</code> and then <code>next start</code> to run the production Next.js server.</p>
<p>This will allow you to test ISR behavior as it would work in a production environment. For further debugging, add the following environment variable to your <code>.env</code> file:</p>
<pre data-lang='bash title=".env"'><code>NEXT_PRIVATE_DEBUG_CACHE=1</code></pre>
<p>This will make the Next.js server console log ISR cache hits and misses. You can inspect the output to see which pages are generated during <code>next build</code>, as well as how pages are updated as paths are accessed on-demand.</p>
<h2 id="caveats">Caveats</h2>
<ul>
<li>ISR is only supported when using the Node.js runtime (default).</li>
<li>ISR is not supported when creating a <a href="#/docs/app/guides/static-exports">Static Export</a>.</li>
<li>Proxy won't be executed for on-demand ISR requests, meaning any path rewrites or logic in Proxy will not be applied. Ensure you are revalidating the exact path. For example, <code>/post/1</code> instead of a rewritten <code>/post-1</code>.</li>
</ul>
<h2 id="platform-support">Platform Support</h2>
<table>
<thead>
<tr>
<th>Deployment Option</th>
<th>Supported</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/getting-started/deploying#nodejs-server">Node.js server</a></td>
<td>Yes</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#docker">Docker container</a></td>
<td>Yes</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#static-export">Static export</a></td>
<td>No</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#adapters">Adapters</a></td>
<td>Platform-specific</td>
</tr>
</tbody></table>
<p>Learn how to <a href="#/docs/app/guides/self-hosting#caching-and-isr">configure ISR</a> when self-hosting Next.js.</p>
<h2 id="version-history">Version history</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v14.1.0</code></td>
<td>Custom <code>cacheHandler</code> is stable.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td>App Router is introduced.</td>
</tr>
<tr>
<td><code>v12.2.0</code></td>
<td>Pages Router: On-Demand ISR is stable</td>
</tr>
<tr>
<td><code>v12.0.0</code></td>
<td>Pages Router: <a href="https://nextjs.org/blog/next-12#bot-aware-isr-fallback">Bot-aware ISR fallback</a> added.</td>
</tr>
<tr>
<td><code>v9.5.0</code></td>
<td>Pages Router: <a href="https://nextjs.org/blog/next-9-5">Stable ISR introduced</a>.</td>
</tr>
</tbody></table>
`
})
