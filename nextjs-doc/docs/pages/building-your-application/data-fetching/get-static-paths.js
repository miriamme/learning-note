registerDocument("/docs/pages/building-your-application/data-fetching/get-static-paths", {
  ko: `<p>페이지가 동적 루트를 가지고 <code>getStaticProps</code>을 사용한다면, 스테이티브 생성을 위해 경로의 목록을 정의해야 합니다. <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ 동적 라우트</a></p>
<p><code>getStaticPaths</code>(Static Site Generation)라는 함수를 동적 경로로 사용하는 페이지에서 내보내면, Next.js는 <code>getStaticPaths</code>에 의해 지정된 모든 경로에 정적으로 사전 렌더링됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/repo/[name].tsx"'><code>import type {
  InferGetStaticPropsType,
  GetStaticProps,
  GetStaticPaths,
} from 'next'

type Repo = {
  name: string
  stargazers_count: number
}

export const getStaticPaths = (async () =&gt; {
  return {
    paths: [
      {
        params: {
          name: 'next.js',
        },
      }, // See the "paths" section below
    ],
    fallback: true, // false or "blocking"
  }
}) satisfies GetStaticPaths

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
<pre data-lang='jsx title="pages/repo/[name].js"'><code>export async function getStaticPaths() {
  return {
    paths: [
      {
        params: {
          name: 'next.js',
        },
      }, // See the "paths" section below
    ],
    fallback: true, // false or "blocking"
  }
}

export async function getStaticProps() {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const repo = await res.json()
  return { props: { repo } }
}

export default function Page({ repo }) {
  return repo.stargazers_count
}</code></pre>
<p><code>getStaticPaths</code> API 참고는 <code>getStaticPaths</code>과 함께 사용할 수 있는 모든 매개 변수와 props를 다룹니다. <a href="#/docs/pages/api-reference/functions/get-static-paths">↗ getStaticPaths API reference</a></p>
<h2 id="when-should-i-use-getstaticpaths">getStaticPaths를 사용할 때?</h2>
<p>동적 경로를 사용하는 페이지의 스테이트로 인하여 <code>getStaticPaths</code>을 사용해야 합니다.</p>
<ul>
<li>데이터는 headless CMS에서 제공됩니다.</li>
<li>데이터베이스에서 나온 데이터가</li>
<li>파일 시스템에서 나온 데이터</li>
<li>데이터는 공개적으로 캐시 될 수 있습니다 (사용자 별)</li>
<li>페이지는 사전 렌더링되어야 ( SEO 용) 매우 빠른 - <code>getStaticProps</code>은 <code>HTML</code> 및 <code>JSON</code> 파일을 생성, 성능을위한 CDN에 의해 캐시 될 수있는 모두</li>
</ul>
<h2 id="when-does-getstaticpaths-run">getStaticPaths 실행을 할 때</h2>
<p><code>getStaticPaths</code>은 생산 중에만 실행되며, 실행 중에 호출되지 않습니다. <code>getStaticPaths</code> 내부에 작성된 코드를 유효하게 할 수 있습니다. 클라이언트 측 번들에서 이 도구로 제거됩니다. <a href="https://next-code-elimination.vercel.app/">↗ with this tool</a></p>
<h3 id="how-does-getstaticprops-run-with-regards-to-getstaticpaths">getStaticProps는 getStaticPaths와 어떻게 실행됩니다.</h3>
<ul>
<li><code>getStaticProps</code>는 빌드 중 반환된 경로에 대한 <code>next build</code>에서 실행됩니다.</li>
<li><code>getStaticProps</code>은 <code>fallback: true</code>를 사용할 때 배경에서 실행됩니다.</li>
<li><code>getStaticProps</code>은 <code>fallback: blocking</code>를 사용할 때 초기 렌더링 전에 호출됩니다.</li>
</ul>
<h2 id="where-can-i-use-getstaticpaths">getStaticPaths를 사용할 수 있는 곳</h2>
<ul>
<li><code>getStaticPaths</code>는 <code>getStaticProps</code>로 사용되어야 합니다</li>
<li><code>getStaticPaths</code>을 <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">getServerSideProps</a>로 사용할 수 없습니다.</li>
<li><code>getStaticProps</code>를 사용하는 다이내믹 루트에서 <code>getStaticPaths</code>을 내보내는 것도 가능합니다. <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ Dynamic Route</a></li>
<li>비 페이지 파일에서 <code>getStaticPaths</code>을 내보내지 못합니다 (예: <code>components</code> 폴더)</li>
<li>독립 기능으로 <code>getStaticPaths</code>을 내보내야 하며 페이지 컴포넌트의 속성이 아닙니다.</li>
</ul>
<h2 id="runs-on-every-request-in-development">개발의 모든 요청에 실행</h2>
<p>개발 (<code>next dev</code>)에서 <code>getStaticPaths</code>는 모든 요청에 호출됩니다.</p>
<h2 id="generating-paths-on-demand">경로의 생성</h2>
<p><code>getStaticPaths</code>은 <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-blocking">fallback</a>로 주문한 빌드에서 페이지가 생성되는 것을 제어할 수 있습니다. 빌드 중에 더 많은 페이지를 생성하면 더 느리게 빌드가 발생할 수 있습니다.</p>
<p><code>paths</code>의 빈 배열을 반환하여 모든 페이지를 실행할 수 있습니다. 다음을 배포할 때 특히 도움이 될 수 있습니다. 예를 들어, 미리 준비된 모든 페이지를 생성하여 더 빠른 빌드를 할 수 있습니다 (하지만 생산 빌드가 아닙니다). 이것은 수백 / 수천 개의 정적 페이지가있는 사이트에 유용합니다.</p>
<pre data-lang='jsx title="pages/posts/[id].js"'><code>export async function getStaticPaths() {
  // When this is true (in preview environments) don't
  // prerender any static pages
  // (faster builds, but slower initial page load)
  if (process.env.SKIP_BUILD_STATIC_GENERATION) {
    return {
      paths: [],
      fallback: 'blocking',
    }
  }

  // Call an external API endpoint to get posts
  const res = await fetch('https://.../posts')
  const posts = await res.json()

  // Get the paths we want to prerender based on posts
  // In production environments, prerender all pages
  // (slower builds, but faster initial page load)
  const paths = posts.map((post) =&gt; ({
    params: { id: post.id },
  }))

  // { fallback: false } means other routes should 404
  return { paths, fallback: false }
}</code></pre>
`,
  en: `<p>If a page has <a href="#/docs/pages/building-your-application/routing/dynamic-routes">Dynamic Routes</a> and uses <code>getStaticProps</code>, it needs to define a list of paths to be statically generated.</p>
<p>When you export a function called <code>getStaticPaths</code> (Static Site Generation) from a page that uses dynamic routes, Next.js will statically prerender all the paths specified by <code>getStaticPaths</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/repo/[name].tsx"'><code>import type {
  InferGetStaticPropsType,
  GetStaticProps,
  GetStaticPaths,
} from 'next'

type Repo = {
  name: string
  stargazers_count: number
}

export const getStaticPaths = (async () =&gt; {
  return {
    paths: [
      {
        params: {
          name: 'next.js',
        },
      }, // See the "paths" section below
    ],
    fallback: true, // false or "blocking"
  }
}) satisfies GetStaticPaths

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
<pre data-lang='jsx title="pages/repo/[name].js"'><code>export async function getStaticPaths() {
  return {
    paths: [
      {
        params: {
          name: 'next.js',
        },
      }, // See the "paths" section below
    ],
    fallback: true, // false or "blocking"
  }
}

export async function getStaticProps() {
  const res = await fetch('https://api.github.com/repos/vercel/next.js')
  const repo = await res.json()
  return { props: { repo } }
}

export default function Page({ repo }) {
  return repo.stargazers_count
}</code></pre>
<p>The <a href="#/docs/pages/api-reference/functions/get-static-paths"><code>getStaticPaths</code> API reference</a> covers all parameters and props that can be used with <code>getStaticPaths</code>.</p>
<h2 id="when-should-i-use-getstaticpaths">When should I use getStaticPaths?</h2>
<p>You should use <code>getStaticPaths</code> if you’re statically prerendering pages that use dynamic routes and:</p>
<ul>
<li>The data comes from a headless CMS</li>
<li>The data comes from a database</li>
<li>The data comes from the filesystem</li>
<li>The data can be publicly cached (not user-specific)</li>
<li>The page must be prerendered (for SEO) and be very fast — <code>getStaticProps</code> generates <code>HTML</code> and <code>JSON</code> files, both of which can be cached by a CDN for performance</li>
</ul>
<h2 id="when-does-getstaticpaths-run">When does getStaticPaths run</h2>
<p><code>getStaticPaths</code> will only run during build in production, it will not be called during runtime. You can validate code written inside <code>getStaticPaths</code> is removed from the client-side bundle <a href="https://next-code-elimination.vercel.app/">with this tool</a>.</p>
<h3 id="how-does-getstaticprops-run-with-regards-to-getstaticpaths">How does getStaticProps run with regards to getStaticPaths</h3>
<ul>
<li><code>getStaticProps</code> runs during <code>next build</code> for any <code>paths</code> returned during build</li>
<li><code>getStaticProps</code> runs in the background when using <code>fallback: true</code></li>
<li><code>getStaticProps</code> is called before initial render when using <code>fallback: blocking</code></li>
</ul>
<h2 id="where-can-i-use-getstaticpaths">Where can I use getStaticPaths</h2>
<ul>
<li><code>getStaticPaths</code> <strong>must</strong> be used with <code>getStaticProps</code></li>
<li>You <strong>cannot</strong> use <code>getStaticPaths</code> with <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props"><code>getServerSideProps</code></a></li>
<li>You can export <code>getStaticPaths</code> from a <a href="#/docs/pages/building-your-application/routing/dynamic-routes">Dynamic Route</a> that also uses <code>getStaticProps</code></li>
<li>You <strong>cannot</strong> export <code>getStaticPaths</code> from non-page file (e.g. your <code>components</code> folder)</li>
<li>You must export <code>getStaticPaths</code> as a standalone function, and not a property of the page component</li>
</ul>
<h2 id="runs-on-every-request-in-development">Runs on every request in development</h2>
<p>In development (<code>next dev</code>), <code>getStaticPaths</code> will be called on every request.</p>
<h2 id="generating-paths-on-demand">Generating paths on-demand</h2>
<p><code>getStaticPaths</code> allows you to control which pages are generated during the build instead of on-demand with <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-blocking"><code>fallback</code></a>. Generating more pages during a build will cause slower builds.</p>
<p>You can defer generating all pages on-demand by returning an empty array for <code>paths</code>. This can be especially helpful when deploying your Next.js application to multiple environments. For example, you can have faster builds by generating all pages on-demand for previews (but not production builds). This is helpful for sites with hundreds/thousands of static pages.</p>
<pre data-lang='jsx title="pages/posts/[id].js"'><code>export async function getStaticPaths() {
  // When this is true (in preview environments) don't
  // prerender any static pages
  // (faster builds, but slower initial page load)
  if (process.env.SKIP_BUILD_STATIC_GENERATION) {
    return {
      paths: [],
      fallback: 'blocking',
    }
  }

  // Call an external API endpoint to get posts
  const res = await fetch('https://.../posts')
  const posts = await res.json()

  // Get the paths we want to prerender based on posts
  // In production environments, prerender all pages
  // (slower builds, but faster initial page load)
  const paths = posts.map((post) =&gt; ({
    params: { id: post.id },
  }))

  // { fallback: false } means other routes should 404
  return { paths, fallback: false }
}</code></pre>
`
})
