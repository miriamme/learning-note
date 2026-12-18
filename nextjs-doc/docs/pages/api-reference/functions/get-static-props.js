registerDocument("/docs/pages/api-reference/functions/get-static-props", {
  ko: `<p><code>getStaticProps</code>라는 함수를 내보내는 것은 함수에서 반환된 props를 사용하여 빌드 시간에 페이지를 미리 정의합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import type { InferGetStaticPropsType, GetStaticProps } from 'next'

type Repo = {
  name: string
  stargazers_count: number
}

export const getStaticProps = (async (context) =&gt; {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const repo = await res.json()
  return { props: { repo } }
}) satisfies GetStaticProps&lt;{
  repo: Repo
}&gt;

export default function Page({
  repo,
}: InferGetStaticPropsType&lt;typeof getStaticProps&gt;) {
  return repo.stargazers_count
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>export async function getStaticProps() {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const repo = await res.json()
  return { props: { repo } }
}

export default function Page({ repo }) {
  return repo.stargazers_count
}</code></pre>
<p><code>getStaticProps</code>에서 사용하기 위해 최상위 범위에서 모듈을 가져올 수 있습니다. 사용 된 가져 오기는 클라이언트 측에 대해 번들하지 않습니다. 이것은 <code>getStaticProps</code>에서 서버 측 코드를 직접 쓸 수 있습니다. 데이터베이스에서 데이터를 가져 오기.</p>
<h2 id="context-parameter">Context 매개 변수</h2>
<p><code>context</code> 매개 변수는 다음과 같은 키가 포함 된 객체입니다.</p>
<table>
<thead>
<tr>
<th>이름</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>params</code></td>
<td>동적 경로를 사용하여 페이지의 경로 매개 변수를 포함합니다. 예를 들어, 페이지 이름은 <code>[id].js</code> 인 경우 <code>params</code>는 <code>{ id: ... }</code>처럼 보일 것입니다. <code>getStaticPaths</code>과 함께 사용해야하며 나중에 설명 할 것입니다. <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ dynamic routes</a></td>
</tr>
<tr>
<td><code>preview</code></td>
<td>(<code>draftMode</code>) <code>preview</code>에 대한 수정은 <a href="#/docs/pages/guides/preview-mode">미리보기 모드</a>와 <code>false</code>에 있는 경우 <code>true</code>입니다.</td>
</tr>
<tr>
<td><code>previewData</code></td>
<td>(<code>draftMode</code>) 미리보기 데이터 세트 <code>setPreviewData</code>. <a href="#/docs/pages/guides/preview-mode">↗ preview</a></td>
</tr>
<tr>
<td><code>draftMode</code></td>
<td><code>draftMode</code>은 <code>true</code>입니다. 페이지가 <a href="#/docs/pages/guides/draft-mode">Draft Mode</a>와 <code>false</code>에 있는 경우.</td>
</tr>
<tr>
<td><code>locale</code></td>
<td>활성 로컬 ( 활성화된 경우)를 포함합니다.</td>
</tr>
<tr>
<td><code>locales</code></td>
<td>지원되는 모든 로컬(if enable)를 포함합니다.</td>
</tr>
<tr>
<td><code>defaultLocale</code></td>
<td>설정된 기본 locale (if enable)를 포함합니다.</td>
</tr>
<tr>
<td><code>revalidateReason</code></td>
<td>함수가 호출된 이유를 제공합니다. "build"(구조 시간에 실행), "stale"(실효 기간 만료 또는 개발 모드에서 실행), "on-demand"(실행된 유효성) <a href="#/docs/pages/building-your-application/data-fetching/get-static-props#runs-on-every-request-in-development">↗ development mode</a> <a href="#/docs/pages/guides/incremental-static-regeneration#on-demand-validation-with-resrevalidate">↗ on-demand revalidation</a></td>
</tr>
</tbody></table>
<h2 id="getstaticprops-return-values">getStaticProps의 반환 값</h2>
<p><code>getStaticProps</code> 함수는 <code>props</code>, <code>redirect</code>, <code>notFound</code>를 포함하는 객체를 <code>revalidate</code> 속성에 따라 반환해야 합니다.</p>
<h3 id="props"><code>props</code></h3>
<p><code>props</code> 객체는 키 값 쌍이며, 각 값이 페이지 컴포넌트에 의해 수신됩니다. <code>props</code>이 전달된 <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify">JSON.stringify</a>로 직렬화 될 수 있도록 직렬화 가능한 객체가되어야 합니다. <a href="https://developer.mozilla.org/docs/Glossary/Serialization">↗ serializable object</a></p>
<pre data-lang="jsx"><code>export async function getStaticProps(context) {
  return {
    props: { message: \`Next.js is awesome\` }, // will be passed to the page component as props
  }
}</code></pre>
<h3 id="revalidate"><code>revalidate</code></h3>
<p><code>revalidate</code> 속성은 페이지 재생이 발생할 수 있는 후 초에 양입니다 (기본 <code>false</code> 또는 재검증 없음).</p>
<pre data-lang="js"><code>// This function gets called at build time on server-side.
// It may be called again, on a serverless function, if
// revalidation is enabled and a new request comes in
export async function getStaticProps() {
  const res = await fetch('https://.../posts')
  const posts = await res.json()

  return {
    props: {
      posts,
    },
    // Next.js will attempt to re-generate the page:
    // - When a request comes in
    // - At most once every 10 seconds
    revalidate: 10, // In seconds
  }
}</code></pre>
<p><a href="#/docs/pages/guides/incremental-static-regeneration">Incremental Static Regeneration</a>에 대해 자세히 알아보세요.</p>
<p>ISR을 레버리지하는 페이지의 캐시 상태는 <code>x-nextjs-cache</code> 응답 헤더의 값을 읽을 수 있습니다. 가능한 값은 다음과 같습니다.</p>
<ul>
<li><code>MISS</code> - 경로는 캐시에 있지 않습니다 (첫 번째 방문에 한 번에,)</li>
<li><code>STALE</code> - 경로는 캐시에 있지만 재검증 시간을 초과하여 배경에서 업데이트됩니다.</li>
<li><code>HIT</code> - 경로는 캐시에 있으며 재검증 시간을 초과하지 않았습니다.</li>
</ul>
<h3 id="notfound"><code>notFound</code></h3>
<p><code>notFound</code> boolean은 <code>404</code> 상태와 <a href="#/docs/pages/building-your-application/routing/custom-error#404-page">404 페이지</a>를 반환 할 수 있습니다. <code>notFound: true</code>로, 페이지는 <code>404</code>를 성공적으로 생성된 페이지가 이전된 경우에도 반환합니다. 이 문서는 사용자 생성된 콘텐츠와 같은 사용 사례를 지원하지 않습니다. Note, <code>notFound</code>은 여기에 설명 된 동일한 <code>revalidate</code> 동작을 따릅니다. <a href="#/docs/pages/api-reference/functions/get-static-props#revalidate">↗ described here</a></p>
<pre data-lang="js"><code>export async function getStaticProps(context) {
  const res = await fetch(\`https://.../data\`)
  const data = await res.json()

  if (!data) {
    return {
      notFound: true,
    }
  }

  return {
    props: { data }, // will be passed to the page component as props
  }
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>notFound</code>는 fallback에 필요하지 않습니다. <code>getStaticPaths</code>에서 반환된 경로로 false 모드는 사전 렌더링됩니다. <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-false">↗ fallback: false</a></p>
</blockquote>
<h3 id="redirect"><code>redirect</code></h3>
<p><code>redirect</code> 객체는 내부 또는 외부 리소스로 리디렉션 할 수 있습니다. <code>{ destination: string, permanent: boolean }</code>의 모양과 일치해야 합니다.</p>
<p>일부 드문 경우, 이전 <code>HTTP</code> 클라이언트에 대한 사용자 정의 상태 코드를 제대로 리디렉션 할 필요가 있습니다. 이 경우, 당신은 영구적 재산 대신 <code>statusCode</code> 속성을 사용할 수 있지만 둘 다. 당신은 basePath를 설정할 수 있습니다: <code>next.config.js</code>에서 리디렉션과 비슷한 false.</p>
<pre data-lang="js"><code>export async function getStaticProps(context) {
  const res = await fetch(\`https://...\`)
  const data = await res.json()

  if (!data) {
    return {
      redirect: {
        destination: '/',
        permanent: false,
        // statusCode: 301
      },
    }
  }

  return {
    props: { data }, // will be passed to the page component as props
  }
}</code></pre>
<p>리다이렉션이 빌드타임에 알려지면 <a href="#/docs/pages/api-reference/config/next-config-js/redirects">next.config.js</a>에 추가되어야 합니다.</p>
<h2 id="reading-files-use-processcwd">파일 읽기 : <code>process.cwd()</code> 사용</h2>
<p>파일은 <code>getStaticProps</code>의 파일 시스템에서 직접 읽을 수 있습니다.</p>
<p>이렇게하려면 파일에 전체 경로를 얻어야합니다.</p>
<p>Next.js가 별도의 디렉터리에 코드를 컴파일하므로 <code>__dirname</code>을 경로를 사용하여 반환하면 페이지 라우터에서 다릅니다.</p>
<p>대신 Next.js가 실행되는 디렉터리를 제공하는 <code>process.cwd()</code>을 사용할 수 있습니다.</p>
<pre data-lang="jsx"><code>import { promises as fs } from 'fs'
import path from 'path'

// posts will be populated at build time by getStaticProps()
function Blog({ posts }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li&gt;
          &lt;h3&gt;{post.filename}&lt;/h3&gt;
          &lt;p&gt;{post.content}&lt;/p&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

// This function gets called at build time on server-side.
// It won't be called on client-side, so you can even do
// direct database queries.
export async function getStaticProps() {
  const postsDirectory = path.join(process.cwd(), 'posts')
  const filenames = await fs.readdir(postsDirectory)

  const posts = filenames.map(async (filename) =&gt; {
    const filePath = path.join(postsDirectory, filename)
    const fileContents = await fs.readFile(filePath, 'utf8')

    // Generally you would parse/transform the contents
    // For example you can transform markdown to HTML here

    return {
      filename,
      content: fileContents,
    }
  })
  // By returning { props: { posts } }, the Blog component
  // will receive \`posts\` as a prop at build time
  return {
    props: {
      posts: await Promise.all(posts),
    },
  }
}

export default Blog</code></pre>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.4.0</code></td>
<td><a href="#/docs/app/getting-started/fetching-data">App Router</a>는 이제 단순 데이터 fetching과 안정적입니다.</td>
</tr>
<tr>
<td><code>v12.2.0</code></td>
<td>On-Demand Incremental 정적 재생은 안정적입니다. <a href="#/docs/pages/guides/incremental-static-regeneration#on-demand-validation-with-resrevalidate">↗ On-Demand Incremental Static Regeneration</a></td>
</tr>
<tr>
<td><code>v12.1.0</code></td>
<td>On-Demand Incremental 정적 재생 추가 (베타). <a href="#/docs/pages/guides/incremental-static-regeneration#on-demand-validation-with-resrevalidate">↗ On-Demand Incremental Static Regeneration</a></td>
</tr>
<tr>
<td><code>v10.0.0</code></td>
<td><code>locale</code>, <code>locales</code>, <code>defaultLocale</code> 및 <code>notFound</code> 옵션 추가.</td>
</tr>
<tr>
<td><code>v10.0.0</code></td>
<td><code>fallback: 'blocking'</code> 반환 옵션 추가.</td>
</tr>
<tr>
<td><code>v9.5.0</code></td>
<td>안정적인 Incremental 정적 재생 <a href="#/docs/pages/guides/incremental-static-regeneration">↗ Incremental Static Regeneration</a></td>
</tr>
<tr>
<td><code>v9.3.0</code></td>
<td><code>getStaticProps</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>Exporting a function called <code>getStaticProps</code> will prerender a page at build time using the props returned from the function:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/index.tsx"'><code>import type { InferGetStaticPropsType, GetStaticProps } from 'next'

type Repo = {
  name: string
  stargazers_count: number
}

export const getStaticProps = (async (context) =&gt; {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const repo = await res.json()
  return { props: { repo } }
}) satisfies GetStaticProps&lt;{
  repo: Repo
}&gt;

export default function Page({
  repo,
}: InferGetStaticPropsType&lt;typeof getStaticProps&gt;) {
  return repo.stargazers_count
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/index.js"'><code>export async function getStaticProps() {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const repo = await res.json()
  return { props: { repo } }
}

export default function Page({ repo }) {
  return repo.stargazers_count
}</code></pre>
<p>You can import modules in top-level scope for use in <code>getStaticProps</code>. Imports used will <strong>not be bundled for the client-side</strong>. This means you can write <strong>server-side code directly in <code>getStaticProps</code></strong>, including fetching data from your database.</p>
<h2 id="context-parameter">Context parameter</h2>
<p>The <code>context</code> parameter is an object containing the following keys:</p>
<table>
<thead>
<tr>
<th>Name</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>params</code></td>
<td>Contains the route parameters for pages using <a href="#/docs/pages/building-your-application/routing/dynamic-routes">dynamic routes</a>. For example, if the page name is <code>[id].js</code>, then <code>params</code> will look like <code>{ id: ... }</code>. You should use this together with <code>getStaticPaths</code>, which we'll explain later.</td>
</tr>
<tr>
<td><code>preview</code></td>
<td>(Deprecated for <code>draftMode</code>) <code>preview</code> is <code>true</code> if the page is in the <a href="#/docs/pages/guides/preview-mode">Preview Mode</a> and <code>false</code> otherwise.</td>
</tr>
<tr>
<td><code>previewData</code></td>
<td>(Deprecated for <code>draftMode</code>) The <a href="#/docs/pages/guides/preview-mode">preview</a> data set by <code>setPreviewData</code>.</td>
</tr>
<tr>
<td><code>draftMode</code></td>
<td><code>draftMode</code> is <code>true</code> if the page is in the <a href="#/docs/pages/guides/draft-mode">Draft Mode</a> and <code>false</code> otherwise.</td>
</tr>
<tr>
<td><code>locale</code></td>
<td>Contains the active locale (if enabled).</td>
</tr>
<tr>
<td><code>locales</code></td>
<td>Contains all supported locales (if enabled).</td>
</tr>
<tr>
<td><code>defaultLocale</code></td>
<td>Contains the configured default locale (if enabled).</td>
</tr>
<tr>
<td><code>revalidateReason</code></td>
<td>Provides a reason for why the function was called. Can be one of: "build" (run at build time), "stale" (revalidate period expired, or running in <a href="#/docs/pages/building-your-application/data-fetching/get-static-props#runs-on-every-request-in-development">development mode</a>), "on-demand" (triggered via <a href="#/docs/pages/guides/incremental-static-regeneration#on-demand-validation-with-resrevalidate">on-demand revalidation</a>)</td>
</tr>
</tbody></table>
<h2 id="getstaticprops-return-values">getStaticProps return values</h2>
<p>The <code>getStaticProps</code> function should return an object containing either <code>props</code>, <code>redirect</code>, or <code>notFound</code> followed by an <strong>optional</strong> <code>revalidate</code> property.</p>
<h3 id="props"><code>props</code></h3>
<p>The <code>props</code> object is a key-value pair, where each value is received by the page component. It should be a <a href="https://developer.mozilla.org/docs/Glossary/Serialization">serializable object</a> so that any props passed, could be serialized with <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify"><code>JSON.stringify</code></a>.</p>
<pre data-lang="jsx"><code>export async function getStaticProps(context) {
  return {
    props: { message: \`Next.js is awesome\` }, // will be passed to the page component as props
  }
}</code></pre>
<h3 id="revalidate"><code>revalidate</code></h3>
<p>The <code>revalidate</code> property is the amount in seconds after which a page re-generation can occur (defaults to <code>false</code> or no revalidation).</p>
<pre data-lang="js"><code>// This function gets called at build time on server-side.
// It may be called again, on a serverless function, if
// revalidation is enabled and a new request comes in
export async function getStaticProps() {
  const res = await fetch('https://.../posts')
  const posts = await res.json()

  return {
    props: {
      posts,
    },
    // Next.js will attempt to re-generate the page:
    // - When a request comes in
    // - At most once every 10 seconds
    revalidate: 10, // In seconds
  }
}</code></pre>
<p>Learn more about <a href="#/docs/pages/guides/incremental-static-regeneration">Incremental Static Regeneration</a>.</p>
<p>The cache status of a page leveraging ISR can be determined by reading the value of the <code>x-nextjs-cache</code> response header. The possible values are the following:</p>
<ul>
<li><code>MISS</code> - the path is not in the cache (occurs at most once, on the first visit)</li>
<li><code>STALE</code> - the path is in the cache but exceeded the revalidate time so it will be updated in the background</li>
<li><code>HIT</code> - the path is in the cache and has not exceeded the revalidate time</li>
</ul>
<h3 id="notfound"><code>notFound</code></h3>
<p>The <code>notFound</code> boolean allows the page to return a <code>404</code> status and <a href="#/docs/pages/building-your-application/routing/custom-error#404-page">404 Page</a>. With <code>notFound: true</code>, the page will return a <code>404</code> even if there was a successfully generated page before. This is meant to support use cases like user-generated content getting removed by its author. Note, <code>notFound</code> follows the same <code>revalidate</code> behavior <a href="#/docs/pages/api-reference/functions/get-static-props#revalidate">described here</a>.</p>
<pre data-lang="js"><code>export async function getStaticProps(context) {
  const res = await fetch(\`https://.../data\`)
  const data = await res.json()

  if (!data) {
    return {
      notFound: true,
    }
  }

  return {
    props: { data }, // will be passed to the page component as props
  }
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>notFound</code> is not needed for <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-false"><code>fallback: false</code></a> mode as only paths returned from <code>getStaticPaths</code> will be prerendered.</p>
</blockquote>
<h3 id="redirect"><code>redirect</code></h3>
<p>The <code>redirect</code> object allows redirecting to internal or external resources. It should match the shape of <code>{ destination: string, permanent: boolean }</code>.</p>
<p>In some rare cases, you might need to assign a custom status code for older <code>HTTP</code> clients to properly redirect. In these cases, you can use the <code>statusCode</code> property instead of the <code>permanent</code> property, <strong>but not both</strong>. You can also set <code>basePath: false</code> similar to redirects in <code>next.config.js</code>.</p>
<pre data-lang="js"><code>export async function getStaticProps(context) {
  const res = await fetch(\`https://...\`)
  const data = await res.json()

  if (!data) {
    return {
      redirect: {
        destination: '/',
        permanent: false,
        // statusCode: 301
      },
    }
  }

  return {
    props: { data }, // will be passed to the page component as props
  }
}</code></pre>
<p>If the redirects are known at build-time, they should be added in <a href="#/docs/pages/api-reference/config/next-config-js/redirects"><code>next.config.js</code></a> instead.</p>
<h2 id="reading-files-use-processcwd">Reading files: Use <code>process.cwd()</code></h2>
<p>Files can be read directly from the filesystem in <code>getStaticProps</code>.</p>
<p>In order to do so you have to get the full path to a file.</p>
<p>Since Next.js compiles your code into a separate directory you can't use <code>__dirname</code> as the path it returns will be different from the Pages Router.</p>
<p>Instead you can use <code>process.cwd()</code> which gives you the directory where Next.js is being executed.</p>
<pre data-lang="jsx"><code>import { promises as fs } from 'fs'
import path from 'path'

// posts will be populated at build time by getStaticProps()
function Blog({ posts }) {
  return (
    &lt;ul&gt;
      {posts.map((post) =&gt; (
        &lt;li&gt;
          &lt;h3&gt;{post.filename}&lt;/h3&gt;
          &lt;p&gt;{post.content}&lt;/p&gt;
        &lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

// This function gets called at build time on server-side.
// It won't be called on client-side, so you can even do
// direct database queries.
export async function getStaticProps() {
  const postsDirectory = path.join(process.cwd(), 'posts')
  const filenames = await fs.readdir(postsDirectory)

  const posts = filenames.map(async (filename) =&gt; {
    const filePath = path.join(postsDirectory, filename)
    const fileContents = await fs.readFile(filePath, 'utf8')

    // Generally you would parse/transform the contents
    // For example you can transform markdown to HTML here

    return {
      filename,
      content: fileContents,
    }
  })
  // By returning { props: { posts } }, the Blog component
  // will receive \`posts\` as a prop at build time
  return {
    props: {
      posts: await Promise.all(posts),
    },
  }
}

export default Blog</code></pre>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.4.0</code></td>
<td><a href="#/docs/app/getting-started/fetching-data">App Router</a> is now stable with simplified data fetching</td>
</tr>
<tr>
<td><code>v12.2.0</code></td>
<td><a href="#/docs/pages/guides/incremental-static-regeneration#on-demand-validation-with-resrevalidate">On-Demand Incremental Static Regeneration</a> is stable.</td>
</tr>
<tr>
<td><code>v12.1.0</code></td>
<td><a href="#/docs/pages/guides/incremental-static-regeneration#on-demand-validation-with-resrevalidate">On-Demand Incremental Static Regeneration</a> added (beta).</td>
</tr>
<tr>
<td><code>v10.0.0</code></td>
<td><code>locale</code>, <code>locales</code>, <code>defaultLocale</code>, and <code>notFound</code> options added.</td>
</tr>
<tr>
<td><code>v10.0.0</code></td>
<td><code>fallback: 'blocking'</code> return option added.</td>
</tr>
<tr>
<td><code>v9.5.0</code></td>
<td>Stable <a href="#/docs/pages/guides/incremental-static-regeneration">Incremental Static Regeneration</a></td>
</tr>
<tr>
<td><code>v9.3.0</code></td>
<td><code>getStaticProps</code> introduced.</td>
</tr>
</tbody></table>
`
})
