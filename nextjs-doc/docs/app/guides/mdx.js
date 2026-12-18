registerDocument("/docs/app/guides/mdx", {
  ko: `<p><a href="https://daringfireball.net/projects/markdown/syntax">Markdown</a>은 텍스트를 포맷하는 데 사용되는 경량의 마크 업 언어입니다. 그것은 당신이 일반 텍스트 문법을 사용하여 작성하고 구조적으로 유효한 HTML로 변환 할 수 있습니다. 그것은 일반적으로 웹 사이트 및 블로그에 콘텐츠를 작성하는 데 사용됩니다.</p>
<p>읽음</p>
<pre data-lang="md"><code>I **love** using [Next.js](https://nextjs.org/)</code></pre>
<p>Output:</p>
<pre data-lang="html"><code>&lt;p&gt;I &lt;strong&gt;love&lt;/strong&gt; using &lt;a href="https://nextjs.org/"&gt;Next.js&lt;/a&gt;&lt;/p&gt;</code></pre>
<p><a href="https://mdxjs.com/">MDX</a>는 Markdown 파일에서 <a href="https://react.dev/learn/writing-markup-with-jsx">JSX</a>를 직접 쓸 수 있는 Markdown의 superset입니다. 그것은 당신의 내용 안에 동적인 상호 작용을 추가하고 React 컴포넌트을 embed 강력한 방법입니다.</p>
<p>Next.js는 애플리케이션 내에서 로컬 MDX 콘텐츠를 지원할 수 있으며, 원격 MDX 파일은 서버에서 동적으로 끌어 넣을 수 있습니다. Next.js 플러그인은 EmEditor의 사용량을 포함하여 Markdown 및 React 컴포넌트를 HTML로 변환합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>전체 작업 예제를 위한 <a href="https://vercel.com/templates/next.js/portfolio-starter-kit">Portfolio Starter Kit</a> 템플릿을 확인하세요.</p>
</blockquote>
<h2 id="install-dependencies">해결</h2>
<p><code>@next/mdx</code> 패키지 및 관련 패키지는 다음을 구성하는 데 사용됩니다. JS 그래서 마크 다운 및 MDX를 처리 할 수 있습니다. 로컬 파일에서 소스 데이터는 <code>.md</code> 또는 <code>.mdx</code> 확장이있는 페이지를 만들 수 있으므로 <code>/pages</code> 또는 <code>/app</code> 디렉터리에서 직접.</p>
<p>다음으로 MDX를 렌더링 할 이러한 패키지를 설치하십시오.js :</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add @next/mdx @mdx-js/loader @mdx-js/react @types/mdx</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install @next/mdx @mdx-js/loader @mdx-js/react @types/mdx</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add @next/mdx @mdx-js/loader @mdx-js/react @types/mdx</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add @next/mdx @mdx-js/loader @mdx-js/react @types/mdx</code></pre>
<h2 id="configure-nextconfigmjs"><code>next.config.mjs</code> 구성</h2>
<p>프로젝트의 루트에서 <code>next.config.mjs</code> 파일을 업데이트하여 MDX를 사용하기 위해 설정하십시오.</p>
<pre data-lang='js title="next.config.mjs"'><code>import createMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configure \`pageExtensions\` to include markdown and MDX files
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  // Optionally, add any other Next.js config below
}

const withMDX = createMDX({
  // Add markdown plugins here, as desired
})

// Merge MDX config with Next.js config
export default withMDX(nextConfig)</code></pre>
<p><code>.mdx</code> 파일을 페이지, 경로, 또는 애플리케이션에 가져다 줄 수 있습니다.</p>
<h3 id="handling-md-files"><code>.md</code> 파일 처리</h3>
<p>기본적으로 <code>@next/mdx</code>은 <code>.mdx</code> <code>extension</code> 파일만 컴파일한다. webpack을 가진 <code>.md</code> 파일을 처리하려면 <code>extension</code> 옵션을 업데이트하십시오.</p>
<pre data-lang='js title="next.config.mjs"'><code>const withMDX = createMDX({
  extension: /\\.(md|mdx)$/,
})</code></pre>
<h2 id="add-an-mdx-componentstsx-file"><code>mdx-components.tsx</code> 파일을 추가</h2>
<p>프로젝트의 루트에 <code>mdx-components.tsx</code> (또는 <code>.js</code>) 파일을 작성하여 글로벌 MDX 컴포넌트를 정의합니다. 예를 들어, <code>pages</code> 또는 <code>app</code> 또는 <code>src</code> 내부와 같은 수준에서 적용 가능한 경우.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="mdx-components.tsx"'><code>import type { MDXComponents } from 'mdx/types'

const components: MDXComponents = {}

export function useMDXComponents(): MDXComponents {
  return components
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="mdx-components.js"'><code>const components = {}

export function useMDXComponents() {
  return components
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>mdx-components.tsx</code>은 App Router를 사용하여 <code>@next/mdx</code>를 사용해야 하며, 사용하지 않을 것입니다.</li>
<li><code>mdx-components.tsx</code> 파일 컨벤션에 대해 자세히 알아보세요. <a href="#/docs/app/api-reference/file-conventions/mdx-components">↗ mdx-components.tsx file convention</a></li>
<li>사용자 정의 스타일과 컴포넌트를 사용하는 방법을 알아보세요. <a href="#/docs/app/guides/mdx#using-custom-styles-and-components">↗ use custom styles and components</a></li>
</ul>
</blockquote>
<h2 id="rendering-mdx">MDX 렌더링</h2>
<p>Next.js의 파일 기반 라우팅을 사용하여 MDX를 렌더링하거나 MDX 파일을 다른 페이지로 가져 오기로 할 수 있습니다.</p>
<h3 id="using-file-based-routing">파일 기반 라우팅을 사용하여</h3>
<p>파일을 기반으로 라우팅을 사용할 때 다른 페이지와 같은 MDX 페이지를 사용할 수 있습니다.</p>
<p>App Router 앱에서 <a href="#/docs/app/getting-started/metadata-and-og-images">metadata</a>를 사용할 수 있습니다.</p>
<p><code>/app</code> 디렉터리 내의 새로운 MDX 페이지를 만드십시오:</p>
<pre data-lang="txt"><code>  my-project
  ├── app
  │   └── mdx-page
  │       └── page.(mdx/md)
  |── mdx-components.(tsx/js)
  └── package.json</code></pre>
<p>MDX를 이 파일에 사용 할 수 있으며, React 컴포넌트를 직접 가져갈 수도 있습니다.</p>
<pre data-lang="mdx"><code>import { MyComponent } from 'my-component'

# Welcome to my MDX page!

This is some **bold** and _italics_ text.

This is a list in markdown:

- One
- Two
- Three

Checkout my React component:

&lt;MyComponent /&gt;</code></pre>
<p><code>/mdx-page</code> 경로로 이동하면 렌더링 된 MDX 페이지를 표시해야 합니다.</p>
<h3 id="using-imports">imports를 사용하여</h3>
<p><code>/app</code> 디렉터리 및 MDX 파일 내에 새 페이지를 작성하면 다음과 같습니다.</p>
<pre data-lang="txt"><code>  .
  ├── app/
  │   └── mdx-page/
  │       └── page.(tsx/js)
  ├── markdown/
  │   └── welcome.(mdx/md)
  ├── mdx-components.(tsx/js)
  └── package.json</code></pre>
<p>MDX를 이 파일에 사용 할 수 있으며, React 컴포넌트를 직접 가져갈 수도 있습니다.</p>
<pre data-lang='mdx title="markdown/welcome.mdx"'><code>import { MyComponent } from 'my-component'

# Welcome to my MDX page!

This is some **bold** and _italics_ text.

This is a list in markdown:

- One
- Two
- Three

Checkout my React component:

&lt;MyComponent /&gt;</code></pre>
<p>페이지 안쪽에 MDX 파일을 가져가 내용을 표시하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/mdx-page/page.tsx"'><code>import Welcome from '@/markdown/welcome.mdx'

export default function Page() {
  return &lt;Welcome /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/mdx-page/page.js"'><code>import Welcome from '@/markdown/welcome.mdx'

export default function Page() {
  return &lt;Welcome /&gt;
}</code></pre>
<p><code>/mdx-page</code> 경로로 이동하면 렌더링 된 MDX 페이지를 표시해야 합니다.</p>
<h3 id="using-dynamic-imports">동적 가져오기을 사용하여</h3>
<p>MDX 파일을 위해 파일시스템 라우팅을 사용 대신 동적 MDX 컴포넌트를 가져올 수 있습니다.</p>
<p>예를 들어, 별도의 디렉터리에서 MDX 컴포넌트를 로드하는 동적 경로 세그먼트가 있습니다.</p>
<p><img alt="Route segments for dynamic MDX components" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/mdx-files.png"/></p>
<p><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>은 제공된 경로의 사전 렌더링에 사용할 수 있습니다. 요청된 슬러그 맵을 가져 오기 전에 실제 파일에 삽입하고 <a href="#/docs/app/api-reference/functions/not-found">notFound()</a> 파일을 존재하지 않는 경우 파일이 존재하지 않는 경우를 호출합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import { notFound } from 'next/navigation'

const contentSlugs = ['welcome', 'about']

export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params

  if (!contentSlugs.includes(slug)) {
    notFound()
  }

  const { default: Post } = await import(\`@/content/\${slug}.mdx\`)

  return &lt;Post /&gt;
}

export function generateStaticParams() {
  return contentSlugs.map((slug) =&gt; ({ slug }))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>import { notFound } from 'next/navigation'

const contentSlugs = ['welcome', 'about']

export default async function Page({ params }) {
  const { slug } = await params

  if (!contentSlugs.includes(slug)) {
    notFound()
  }

  const { default: Post } = await import(\`@/content/\${slug}.mdx\`)

  return &lt;Post /&gt;
}

export function generateStaticParams() {
  return contentSlugs.map((slug) =&gt; ({ slug }))
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>가져 오기에 <code>.mdx</code> 파일 확장명을 지정합니다. 모듈 경로 별명으로 (예를 들어, <code>@/content</code>)를 사용하려면 가져 오기 경로가 단순화됩니다. <a href="#/docs/app/getting-started/installation#set-up-absolute-imports-and-module-path-aliases">↗ module path aliases</a></p>
</blockquote>
<h2 id="using-custom-styles-and-components">사용자 정의 스타일과 컴포넌트를 사용하여</h2>
<p>Markdown, 렌더링 할 때, 네이티브 HTML 요소에지도. 예를 들어, 다음 Markdown을 작성:</p>
<pre data-lang="md"><code>## This is a heading

This is a list in markdown:

- One
- Two
- Three</code></pre>
<p>다음 HTML을 생성:</p>
<pre data-lang="html"><code>&lt;h2&gt;This is a heading&lt;/h2&gt;

&lt;p&gt;This is a list in markdown:&lt;/p&gt;

&lt;ul&gt;
  &lt;li&gt;One&lt;/li&gt;
  &lt;li&gt;Two&lt;/li&gt;
  &lt;li&gt;Three&lt;/li&gt;
&lt;/ul&gt;</code></pre>
<p>Markdown을 스타일로하려면 생성 된 HTML 요소로지도 할 수 있는 사용자 정의 컴포넌트를 제공 할 수 있습니다. 스타일과 컴포넌트는 글로벌, 로컬로 구현 될 수 있으며 공유 레이아웃.</p>
<h3 id="global-styles-and-components">글로벌 스타일과 컴포넌트</h3>
<p><code>mdx-components.tsx</code>의 스타일과 컴포넌트는 애플리케이션에 모든 MDX 파일에 영향을 미칠 것입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="mdx-components.tsx"'><code>import type { MDXComponents } from 'mdx/types'
import Image, { ImageProps } from 'next/image'

// This file allows you to provide custom React components
// to be used in MDX files. You can import and use any
// React component you want, including inline styles,
// components from other libraries, and more.

const components = {
  // Allows customizing built-in components, e.g. to add styling.
  h1: ({ children }) =&gt; (
    &lt;h1 style={{ color: 'red', fontSize: '48px' }}&gt;{children}&lt;/h1&gt;
  ),
  img: (props) =&gt; (
    &lt;Image
      sizes="100vw"
      style={{ width: '100%', height: 'auto' }}
      {...(props as ImageProps)}
    /&gt;
  ),
} satisfies MDXComponents

export function useMDXComponents(): MDXComponents {
  return components
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="mdx-components.js"'><code>import Image from 'next/image'

// This file allows you to provide custom React components
// to be used in MDX files. You can import and use any
// React component you want, including inline styles,
// components from other libraries, and more.

const components = {
  // Allows customizing built-in components, e.g. to add styling.
  h1: ({ children }) =&gt; (
    &lt;h1 style={{ color: 'red', fontSize: '48px' }}&gt;{children}&lt;/h1&gt;
  ),
  img: (props) =&gt; (
    &lt;Image sizes="100vw" style={{ width: '100%', height: 'auto' }} {...props} /&gt;
  ),
}

export function useMDXComponents() {
  return components
}</code></pre>
<h3 id="local-styles-and-components">로컬 스타일과 컴포넌트</h3>
<p>로컬 스타일과 컴포넌트를 가져올 수 있습니다. 지정된 페이지에 가져 오기 MDX 컴포넌트로 전달할 수 있습니다. 이들은 글로벌 스타일과 컴포넌트를 통합하고 있습니다. <a href="#/docs/app/guides/mdx#global-styles-and-components">↗ global styles and components</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/mdx-page/page.tsx"'><code>import Welcome from '@/markdown/welcome.mdx'

function CustomH1({ children }) {
  return &lt;h1 style={{ color: 'blue', fontSize: '100px' }}&gt;{children}&lt;/h1&gt;
}

const overrideComponents = {
  h1: CustomH1,
}

export default function Page() {
  return &lt;Welcome components={overrideComponents} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/mdx-page/page.js"'><code>import Welcome from '@/markdown/welcome.mdx'

function CustomH1({ children }) {
  return &lt;h1 style={{ color: 'blue', fontSize: '100px' }}&gt;{children}&lt;/h1&gt;
}

const overrideComponents = {
  h1: CustomH1,
}

export default function Page() {
  return &lt;Welcome components={overrideComponents} /&gt;
}</code></pre>
<h3 id="shared-layouts">공유 레이아웃</h3>
<p>MDX 페이지의 레이아웃을 공유하려면 App Router를 사용하여 내장 레이아웃 지원을 사용할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/layout">↗ built-in layouts support</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/mdx-page/layout.tsx"'><code>export default function MdxLayout({ children }: { children: React.ReactNode }) {
  // Create any shared layout or styles here
  return &lt;div style={{ color: 'blue' }}&gt;{children}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/mdx-page/layout.js"'><code>export default function MdxLayout({ children }) {
  // Create any shared layout or styles here
  return &lt;div style={{ color: 'blue' }}&gt;{children}&lt;/div&gt;
}</code></pre>
<h3 id="using-tailwind-typography-plugin">Tailwind typography 플러그인을 사용하여</h3>
<p><code>@tailwindcss/typography</code> 플러그인을 사용하여 애플리케이션을 스타일로 맞춤 윈드를 사용하는 경우, 귀하의 마그다운 파일에 맞춤 윈드 구성 및 스타일을 재사용 할 수 있습니다. <a href="https://tailwindcss.com">↗ Tailwind</a> <a href="https://tailwindcss.com/docs/plugins#typography">↗ @tailwindcss/typography plugin</a></p>
<p>플러그인은 <code>prose</code> 클래스의 세트를 추가하여 원스톱과 같은 소스에서 온 콘텐츠 블록에 태필 스타일을 추가 할 수 있습니다.</p>
<p>Tailwind 태전을 설치하고 공유 레이아웃을 사용하여 <code>prose</code>을 추가합니다. <a href="https://github.com/tailwindlabs/tailwindcss-typography?tab=readme-ov-file#installation">↗ Install Tailwind typography</a> <a href="#/docs/app/guides/mdx#shared-layouts">↗ shared layouts</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/mdx-page/layout.tsx"'><code>export default function MdxLayout({ children }: { children: React.ReactNode }) {
  // Create any shared layout or styles here
  return (
    &lt;div className="prose prose-headings:mt-8 prose-headings:font-semibold prose-headings:text-black prose-h1:text-5xl prose-h2:text-4xl prose-h3:text-3xl prose-h4:text-2xl prose-h5:text-xl prose-h6:text-lg dark:prose-headings:text-white"&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/mdx-page/layout.js"'><code>export default function MdxLayout({ children }) {
  // Create any shared layout or styles here
  return (
    &lt;div className="prose prose-headings:mt-8 prose-headings:font-semibold prose-headings:text-black prose-h1:text-5xl prose-h2:text-4xl prose-h3:text-3xl prose-h4:text-2xl prose-h5:text-xl prose-h6:text-lg dark:prose-headings:text-white"&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="frontmatter">Frontmatter</h2>
<p>Frontmatter는 페이지에 대한 데이터를 저장하기 위해 사용할 수 있는 키 / 값 페어링과 같은 YAML입니다. <code>@next/mdx</code>은 기본적으로 frontmatter를 지원하지 않지만, MDX 콘텐츠에 frontmatter를 추가하기위한 많은 솔루션이 있습니다.</p>
<ul>
<li><a href="https://github.com/remarkjs/remark-frontmatter">말 frontmatter</a></li>
<li><a href="https://github.com/remcohaszing/remark-mdx-frontmatter">remark-mdx-frontmatter</a></li>
<li><a href="https://github.com/jonschlinkert/gray-matter">회색 매트</a></li>
</ul>
<p><code>@next/mdx</code>은 다른 JavaScript 컴포넌트와 같은 내보내기을 사용할 수 있습니다.</p>
<pre data-lang='mdx title="content/blog-post.mdx"'><code>export const metadata = {
  author: 'John Doe',
}

# Blog post</code></pre>
<p>Metadata는 이제 MDX 파일 밖에 참조 될 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>import BlogPost, { metadata } from '@/content/blog-post.mdx'

export default function Page() {
  console.log('metadata: ', metadata)
  //=&gt; { author: 'John Doe' }
  return &lt;BlogPost /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>import BlogPost, { metadata } from '@/content/blog-post.mdx'

export default function Page() {
  console.log('metadata: ', metadata)
  //=&gt; { author: 'John Doe' }
  return &lt;BlogPost /&gt;
}</code></pre>
<p>MDX 및 추출 데이터 수집을 통해 이식 할 때 일반적인 사용 사례입니다. 예를 들어, 모든 블로그 게시물에서 블로그 인덱스 페이지를 생성. Node의 <code>fs</code> 모듈 또는 <a href="https://www.npmjs.com/package/globby">globby</a>와 같은 패키지를 사용하여 게시물의 디렉터리를 읽고 메타 데이터를 추출 할 수 있습니다. <a href="https://nodejs.org/api/fs.html">↗ Node's fs module</a></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>fs</code>, <code>globby</code> 등은 서버 측에서만 사용할 수 있습니다.</li>
<li>전체 작업 예제를 위한 <a href="https://vercel.com/templates/next.js/portfolio-starter-kit">Portfolio Starter Kit</a> 템플릿을 확인하세요.</li>
</ul>
</blockquote>
<h2 id="remark-and-rehype-plugins">말과 rehype 플러그인</h2>
<p>선택적으로 MDX 콘텐츠를 변환하는 remark 및 rehype 플러그인을 제공 할 수 있습니다.</p>
<p>예를 들어 GitHub의 맛을 낸 Markdown을 지원할 <a href="https://github.com/remarkjs/remark-gfm">remark-gfm</a>를 사용할 수 있습니다.</p>
<p>비고 및 재혁 생태계가 ESM 만이기 때문에 구성 파일로 <code>next.config.mjs</code> 또는 <code>next.config.ts</code>를 사용할 필요가 있습니다.</p>
<pre data-lang='js title="next.config.mjs"'><code>import remarkGfm from 'remark-gfm'
import createMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow .mdx extensions for files
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  // Optionally, add any other Next.js config below
}

const withMDX = createMDX({
  // Add markdown plugins here, as desired
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [],
  },
})

// Combine MDX and Next.js config
export default withMDX(nextConfig)</code></pre>
<h3 id="using-plugins-with-turbopack">Turbopack과 플러그인을 사용하여</h3>
<p><a href="#/docs/app/api-reference/turbopack">Turbopack</a>과 플러그인을 사용하려면 최신 <code>@next/mdx</code>로 업그레이드하고 문자열을 사용하여 플러그인 이름을 지정하십시오.</p>
<pre data-lang='js title="next.config.mjs"'><code>import createMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
}

const withMDX = createMDX({
  options: {
    remarkPlugins: [
      // Without options
      'remark-gfm',
      // With options
      ['remark-toc', { heading: 'The Table' }],
    ],
    rehypePlugins: [
      // Without options
      'rehype-slug',
      // With options
      ['rehype-katex', { strict: true, throwOnError: true }],
    ],
  },
})

export default withMDX(nextConfig)</code></pre>
<blockquote>
<p>알아 두기</p>
<p>serializable 옵션이 없는 말과 rehype 플러그인은 JavaScript 함수가 Rust로 전달되지 않기 때문에 <a href="#/docs/app/api-reference/turbopack">Turbopack</a>과 함께 아직 사용할 수 없습니다.</p>
</blockquote>
<h2 id="deep-dive-how-do-you-transform-markdown-into-html">딥 다이브: HTML로 Markdown을 변환하는 방법은?</h2>
<p>React는 기본적으로 Markdown을 이해하지 않습니다. Markdown Plaintext는 HTML로 변환되어야 합니다. 이것은 <code>remark</code> 및 <code>rehype</code>로 수행될 수 있습니다.</p>
<p><code>remark</code>은 Markdown의 주위에 도구의 생태계입니다. <code>rehype</code>는 동일하지만 HTML에 대한 것입니다. 예를 들어, 다음 코드 스니펫은 HTML로 Markdown을 변환합니다.</p>
<pre data-lang="js"><code>import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import rehypeSanitize from 'rehype-sanitize'
import rehypeStringify from 'rehype-stringify'

main()

async function main() {
  const file = await unified()
    .use(remarkParse) // Convert into markdown AST
    .use(remarkRehype) // Transform to HTML AST
    .use(rehypeSanitize) // Sanitize HTML input
    .use(rehypeStringify) // Convert AST into serialized HTML
    .process('Hello, Next.js!')

  console.log(String(file)) // &lt;p&gt;Hello, Next.js!&lt;/p&gt;
}</code></pre>
<p><code>remark</code> 및 <code>rehype</code> 생태계에는 구문 강조, 연결 헤드, 내용의 테이블을 생성, 및 더 많은 플러그인이 포함되어 있습니다. <a href="https://github.com/atomiks/rehype-pretty-code">↗ syntax highlighting</a> <a href="https://github.com/rehypejs/rehype-autolink-headings">↗ linking headings</a> <a href="https://github.com/remarkjs/remark-toc">↗ generating a table of contents</a></p>
<p><code>@next/mdx</code>을 위와 같이 사용하면 <code>remark</code> 또는 <code>rehype</code>를 직접 사용해야 할 필요가 없습니다. <code>@next/mdx</code> 패키지가 언젠가 수행되는 것을 깊이 이해하는 데 대해 설명합니다.</p>
<h2 id="using-the-rust-based-mdx-compiler-experimental">Rust 기반 MDX 컴파일러 사용 (예 : 실험)</h2>
<p>Next.js는 Rust에 쓴 새로운 MDX 컴파일러를 지원합니다. 이 컴파일러는 여전히 실험적이고 생산용으로 권장되지 않습니다. 새로운 컴파일러를 사용하려면 다음을 구성해야 합니다.config.js를 사용하면 <code>withMDX</code>로 전달할 때 다음을 구성해야 합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = withMDX({
  experimental: {
    mdxRs: true,
  },
})</code></pre>
<p><code>mdxRs</code>은 mdx 파일을 변환하는 방법을 구성하는 객체를 허용합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = withMDX({
  experimental: {
    mdxRs: {
      jsxRuntime?: string            // Custom jsx runtime
      jsxImportSource?: string       // Custom jsx import source,
      providerImportSource?: string  // Module providing a \`useMDXComponents\` context
      mdxType?: 'gfm' | 'commonmark' // Configure what kind of mdx syntax will be used to parse &amp; transform
    },
  },
})</code></pre>
<h2 id="helpful-links">Helpful Links</h2>
<ul>
<li><a href="https://mdxjs.com">MDX</a></li>
<li><a href="https://www.npmjs.com/package/@next/mdx"><code>@next/mdx</code></a></li>
<li><a href="https://github.com/remarkjs/remark">말에</a></li>
<li><a href="https://github.com/rehypejs/rehype">rehype</a></li>
<li><a href="https://markdoc.dev/docs/nextjs">Markdoc</a></li>
</ul>
`,
  en: `<p><a href="https://daringfireball.net/projects/markdown/syntax">Markdown</a> is a lightweight markup language used to format text. It allows you to write using plain text syntax and convert it to structurally valid HTML. It's commonly used for writing content on websites and blogs.</p>
<p>You write...</p>
<pre data-lang="md"><code>I **love** using [Next.js](https://nextjs.org/)</code></pre>
<p>Output:</p>
<pre data-lang="html"><code>&lt;p&gt;I &lt;strong&gt;love&lt;/strong&gt; using &lt;a href="https://nextjs.org/"&gt;Next.js&lt;/a&gt;&lt;/p&gt;</code></pre>
<p><a href="https://mdxjs.com/">MDX</a> is a superset of markdown that lets you write <a href="https://react.dev/learn/writing-markup-with-jsx">JSX</a> directly in your markdown files. It is a powerful way to add dynamic interactivity and embed React components within your content.</p>
<p>Next.js can support both local MDX content inside your application, as well as remote MDX files fetched dynamically on the server. The Next.js plugin handles transforming markdown and React components into HTML, including support for usage in Server Components (the default in App Router).</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>View the <a href="https://vercel.com/templates/next.js/portfolio-starter-kit">Portfolio Starter Kit</a> template for a complete working example.</p>
</blockquote>
<h2 id="install-dependencies">Install dependencies</h2>
<p>The <code>@next/mdx</code> package, and related packages, are used to configure Next.js so it can process markdown and MDX. <strong>It sources data from local files</strong>, allowing you to create pages with a <code>.md</code> or <code>.mdx</code> extension, directly in your <code>/pages</code> or <code>/app</code> directory.</p>
<p>Install these packages to render MDX with Next.js:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add @next/mdx @mdx-js/loader @mdx-js/react @types/mdx</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install @next/mdx @mdx-js/loader @mdx-js/react @types/mdx</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add @next/mdx @mdx-js/loader @mdx-js/react @types/mdx</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add @next/mdx @mdx-js/loader @mdx-js/react @types/mdx</code></pre>
<h2 id="configure-nextconfigmjs">Configure <code>next.config.mjs</code></h2>
<p>Update the <code>next.config.mjs</code> file at your project's root to configure it to use MDX:</p>
<pre data-lang='js title="next.config.mjs"'><code>import createMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configure \`pageExtensions\` to include markdown and MDX files
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  // Optionally, add any other Next.js config below
}

const withMDX = createMDX({
  // Add markdown plugins here, as desired
})

// Merge MDX config with Next.js config
export default withMDX(nextConfig)</code></pre>
<p>This allows <code>.mdx</code> files to act as pages, routes, or imports in your application.</p>
<h3 id="handling-md-files">Handling <code>.md</code> files</h3>
<p>By default, <code>@next/mdx</code> only compiles files with the <code>.mdx</code> extension. To handle <code>.md</code> files with webpack, update the <code>extension</code> option:</p>
<pre data-lang='js title="next.config.mjs"'><code>const withMDX = createMDX({
  extension: /\\.(md|mdx)$/,
})</code></pre>
<h2 id="add-an-mdx-componentstsx-file">Add an <code>mdx-components.tsx</code> file</h2>
<p>Create an <code>mdx-components.tsx</code> (or <code>.js</code>) file in the root of your project to define global MDX Components. For example, at the same level as <code>pages</code> or <code>app</code>, or inside <code>src</code> if applicable.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="mdx-components.tsx"'><code>import type { MDXComponents } from 'mdx/types'

const components: MDXComponents = {}

export function useMDXComponents(): MDXComponents {
  return components
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="mdx-components.js"'><code>const components = {}

export function useMDXComponents() {
  return components
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><code>mdx-components.tsx</code> is <strong>required</strong> to use <code>@next/mdx</code> with App Router and will not work without it.</li>
<li>Learn more about the <a href="#/docs/app/api-reference/file-conventions/mdx-components"><code>mdx-components.tsx</code> file convention</a>.</li>
<li>Learn how to <a href="#/docs/app/guides/mdx#using-custom-styles-and-components">use custom styles and components</a>.</li>
</ul>
</blockquote>
<h2 id="rendering-mdx">Rendering MDX</h2>
<p>You can render MDX using Next.js's file based routing or by importing MDX files into other pages.</p>
<h3 id="using-file-based-routing">Using file based routing</h3>
<p>When using file based routing, you can use MDX pages like any other page.</p>
<p>In App Router apps, that includes being able to use <a href="#/docs/app/getting-started/metadata-and-og-images">metadata</a>.</p>
<p>Create a new MDX page within the <code>/app</code> directory:</p>
<pre data-lang="txt"><code>  my-project
  ├── app
  │   └── mdx-page
  │       └── page.(mdx/md)
  |── mdx-components.(tsx/js)
  └── package.json</code></pre>
<p>You can use MDX in these files, and even import React components, directly inside your MDX page:</p>
<pre data-lang="mdx"><code>import { MyComponent } from 'my-component'

# Welcome to my MDX page!

This is some **bold** and _italics_ text.

This is a list in markdown:

- One
- Two
- Three

Checkout my React component:

&lt;MyComponent /&gt;</code></pre>
<p>Navigating to the <code>/mdx-page</code> route should display your rendered MDX page.</p>
<h3 id="using-imports">Using imports</h3>
<p>Create a new page within the <code>/app</code> directory and an MDX file wherever you'd like:</p>
<pre data-lang="txt"><code>  .
  ├── app/
  │   └── mdx-page/
  │       └── page.(tsx/js)
  ├── markdown/
  │   └── welcome.(mdx/md)
  ├── mdx-components.(tsx/js)
  └── package.json</code></pre>
<p>You can use MDX in these files, and even import React components, directly inside your MDX page:</p>
<pre data-lang='mdx title="markdown/welcome.mdx"'><code>import { MyComponent } from 'my-component'

# Welcome to my MDX page!

This is some **bold** and _italics_ text.

This is a list in markdown:

- One
- Two
- Three

Checkout my React component:

&lt;MyComponent /&gt;</code></pre>
<p>Import the MDX file inside the page to display the content:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/mdx-page/page.tsx"'><code>import Welcome from '@/markdown/welcome.mdx'

export default function Page() {
  return &lt;Welcome /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/mdx-page/page.js"'><code>import Welcome from '@/markdown/welcome.mdx'

export default function Page() {
  return &lt;Welcome /&gt;
}</code></pre>
<p>Navigating to the <code>/mdx-page</code> route should display your rendered MDX page.</p>
<h3 id="using-dynamic-imports">Using dynamic imports</h3>
<p>You can import dynamic MDX components instead of using filesystem routing for MDX files.</p>
<p>For example, you can have a dynamic route segment which loads MDX components from a separate directory:</p>
<p><img alt="Route segments for dynamic MDX components" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/mdx-files.png"/></p>
<p><a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> can be used to prerender the provided routes. Check that the requested slug maps to a real file before importing it, and call <a href="#/docs/app/api-reference/functions/not-found"><code>notFound()</code></a> if the file does not exist:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import { notFound } from 'next/navigation'

const contentSlugs = ['welcome', 'about']

export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params

  if (!contentSlugs.includes(slug)) {
    notFound()
  }

  const { default: Post } = await import(\`@/content/\${slug}.mdx\`)

  return &lt;Post /&gt;
}

export function generateStaticParams() {
  return contentSlugs.map((slug) =&gt; ({ slug }))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>import { notFound } from 'next/navigation'

const contentSlugs = ['welcome', 'about']

export default async function Page({ params }) {
  const { slug } = await params

  if (!contentSlugs.includes(slug)) {
    notFound()
  }

  const { default: Post } = await import(\`@/content/\${slug}.mdx\`)

  return &lt;Post /&gt;
}

export function generateStaticParams() {
  return contentSlugs.map((slug) =&gt; ({ slug }))
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Ensure you specify the <code>.mdx</code> file extension in your import. While it is not required to use <a href="#/docs/app/getting-started/installation#set-up-absolute-imports-and-module-path-aliases">module path aliases</a> (e.g., <code>@/content</code>), it does simplify your import path.</p>
</blockquote>
<h2 id="using-custom-styles-and-components">Using custom styles and components</h2>
<p>Markdown, when rendered, maps to native HTML elements. For example, writing the following markdown:</p>
<pre data-lang="md"><code>## This is a heading

This is a list in markdown:

- One
- Two
- Three</code></pre>
<p>Generates the following HTML:</p>
<pre data-lang="html"><code>&lt;h2&gt;This is a heading&lt;/h2&gt;

&lt;p&gt;This is a list in markdown:&lt;/p&gt;

&lt;ul&gt;
  &lt;li&gt;One&lt;/li&gt;
  &lt;li&gt;Two&lt;/li&gt;
  &lt;li&gt;Three&lt;/li&gt;
&lt;/ul&gt;</code></pre>
<p>To style your markdown, you can provide custom components that map to the generated HTML elements. Styles and components can be implemented globally, locally, and with shared layouts.</p>
<h3 id="global-styles-and-components">Global styles and components</h3>
<p>Adding styles and components in <code>mdx-components.tsx</code> will affect <em>all</em> MDX files in your application.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="mdx-components.tsx"'><code>import type { MDXComponents } from 'mdx/types'
import Image, { ImageProps } from 'next/image'

// This file allows you to provide custom React components
// to be used in MDX files. You can import and use any
// React component you want, including inline styles,
// components from other libraries, and more.

const components = {
  // Allows customizing built-in components, e.g. to add styling.
  h1: ({ children }) =&gt; (
    &lt;h1 style={{ color: 'red', fontSize: '48px' }}&gt;{children}&lt;/h1&gt;
  ),
  img: (props) =&gt; (
    &lt;Image
      sizes="100vw"
      style={{ width: '100%', height: 'auto' }}
      {...(props as ImageProps)}
    /&gt;
  ),
} satisfies MDXComponents

export function useMDXComponents(): MDXComponents {
  return components
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="mdx-components.js"'><code>import Image from 'next/image'

// This file allows you to provide custom React components
// to be used in MDX files. You can import and use any
// React component you want, including inline styles,
// components from other libraries, and more.

const components = {
  // Allows customizing built-in components, e.g. to add styling.
  h1: ({ children }) =&gt; (
    &lt;h1 style={{ color: 'red', fontSize: '48px' }}&gt;{children}&lt;/h1&gt;
  ),
  img: (props) =&gt; (
    &lt;Image sizes="100vw" style={{ width: '100%', height: 'auto' }} {...props} /&gt;
  ),
}

export function useMDXComponents() {
  return components
}</code></pre>
<h3 id="local-styles-and-components">Local styles and components</h3>
<p>You can apply local styles and components to specific pages by passing them into imported MDX components. These will merge with and override <a href="#/docs/app/guides/mdx#global-styles-and-components">global styles and components</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/mdx-page/page.tsx"'><code>import Welcome from '@/markdown/welcome.mdx'

function CustomH1({ children }) {
  return &lt;h1 style={{ color: 'blue', fontSize: '100px' }}&gt;{children}&lt;/h1&gt;
}

const overrideComponents = {
  h1: CustomH1,
}

export default function Page() {
  return &lt;Welcome components={overrideComponents} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/mdx-page/page.js"'><code>import Welcome from '@/markdown/welcome.mdx'

function CustomH1({ children }) {
  return &lt;h1 style={{ color: 'blue', fontSize: '100px' }}&gt;{children}&lt;/h1&gt;
}

const overrideComponents = {
  h1: CustomH1,
}

export default function Page() {
  return &lt;Welcome components={overrideComponents} /&gt;
}</code></pre>
<h3 id="shared-layouts">Shared layouts</h3>
<p>To share a layout across MDX pages, you can use the <a href="#/docs/app/api-reference/file-conventions/layout">built-in layouts support</a> with the App Router.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/mdx-page/layout.tsx"'><code>export default function MdxLayout({ children }: { children: React.ReactNode }) {
  // Create any shared layout or styles here
  return &lt;div style={{ color: 'blue' }}&gt;{children}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/mdx-page/layout.js"'><code>export default function MdxLayout({ children }) {
  // Create any shared layout or styles here
  return &lt;div style={{ color: 'blue' }}&gt;{children}&lt;/div&gt;
}</code></pre>
<h3 id="using-tailwind-typography-plugin">Using Tailwind typography plugin</h3>
<p>If you are using <a href="https://tailwindcss.com">Tailwind</a> to style your application, using the <a href="https://tailwindcss.com/docs/plugins#typography"><code>@tailwindcss/typography</code> plugin</a> will allow you to reuse your Tailwind configuration and styles in your markdown files.</p>
<p>The plugin adds a set of <code>prose</code> classes that can be used to add typographic styles to content blocks that come from sources, like markdown.</p>
<p><a href="https://github.com/tailwindlabs/tailwindcss-typography?tab=readme-ov-file#installation">Install Tailwind typography</a> and use with <a href="#/docs/app/guides/mdx#shared-layouts">shared layouts</a> to add the <code>prose</code> you want.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/mdx-page/layout.tsx"'><code>export default function MdxLayout({ children }: { children: React.ReactNode }) {
  // Create any shared layout or styles here
  return (
    &lt;div className="prose prose-headings:mt-8 prose-headings:font-semibold prose-headings:text-black prose-h1:text-5xl prose-h2:text-4xl prose-h3:text-3xl prose-h4:text-2xl prose-h5:text-xl prose-h6:text-lg dark:prose-headings:text-white"&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/mdx-page/layout.js"'><code>export default function MdxLayout({ children }) {
  // Create any shared layout or styles here
  return (
    &lt;div className="prose prose-headings:mt-8 prose-headings:font-semibold prose-headings:text-black prose-h1:text-5xl prose-h2:text-4xl prose-h3:text-3xl prose-h4:text-2xl prose-h5:text-xl prose-h6:text-lg dark:prose-headings:text-white"&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="frontmatter">Frontmatter</h2>
<p>Frontmatter is a YAML like key/value pairing that can be used to store data about a page. <code>@next/mdx</code> does <strong>not</strong> support frontmatter by default, though there are many solutions for adding frontmatter to your MDX content, such as:</p>
<ul>
<li><a href="https://github.com/remarkjs/remark-frontmatter">remark-frontmatter</a></li>
<li><a href="https://github.com/remcohaszing/remark-mdx-frontmatter">remark-mdx-frontmatter</a></li>
<li><a href="https://github.com/jonschlinkert/gray-matter">gray-matter</a></li>
</ul>
<p><code>@next/mdx</code> <strong>does</strong> allow you to use exports like any other JavaScript component:</p>
<pre data-lang='mdx title="content/blog-post.mdx"'><code>export const metadata = {
  author: 'John Doe',
}

# Blog post</code></pre>
<p>Metadata can now be referenced outside of the MDX file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>import BlogPost, { metadata } from '@/content/blog-post.mdx'

export default function Page() {
  console.log('metadata: ', metadata)
  //=&gt; { author: 'John Doe' }
  return &lt;BlogPost /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>import BlogPost, { metadata } from '@/content/blog-post.mdx'

export default function Page() {
  console.log('metadata: ', metadata)
  //=&gt; { author: 'John Doe' }
  return &lt;BlogPost /&gt;
}</code></pre>
<p>A common use case for this is when you want to iterate over a collection of MDX and extract data. For example, creating a blog index page from all blog posts. You can use packages like <a href="https://nodejs.org/api/fs.html">Node's <code>fs</code> module</a> or <a href="https://www.npmjs.com/package/globby">globby</a> to read a directory of posts and extract the metadata.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Using <code>fs</code>, <code>globby</code>, etc. can only be used server-side.</li>
<li>View the <a href="https://vercel.com/templates/next.js/portfolio-starter-kit">Portfolio Starter Kit</a> template for a complete working example.</li>
</ul>
</blockquote>
<h2 id="remark-and-rehype-plugins">remark and rehype Plugins</h2>
<p>You can optionally provide remark and rehype plugins to transform the MDX content.</p>
<p>For example, you can use <a href="https://github.com/remarkjs/remark-gfm"><code>remark-gfm</code></a> to support GitHub Flavored Markdown.</p>
<p>Since the remark and rehype ecosystem is ESM only, you'll need to use <code>next.config.mjs</code> or <code>next.config.ts</code> as the configuration file.</p>
<pre data-lang='js title="next.config.mjs"'><code>import remarkGfm from 'remark-gfm'
import createMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow .mdx extensions for files
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  // Optionally, add any other Next.js config below
}

const withMDX = createMDX({
  // Add markdown plugins here, as desired
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [],
  },
})

// Combine MDX and Next.js config
export default withMDX(nextConfig)</code></pre>
<h3 id="using-plugins-with-turbopack">Using Plugins with Turbopack</h3>
<p>To use plugins with <a href="#/docs/app/api-reference/turbopack">Turbopack</a>, upgrade to the latest <code>@next/mdx</code> and specify plugin names using a string:</p>
<pre data-lang='js title="next.config.mjs"'><code>import createMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
}

const withMDX = createMDX({
  options: {
    remarkPlugins: [
      // Without options
      'remark-gfm',
      // With options
      ['remark-toc', { heading: 'The Table' }],
    ],
    rehypePlugins: [
      // Without options
      'rehype-slug',
      // With options
      ['rehype-katex', { strict: true, throwOnError: true }],
    ],
  },
})

export default withMDX(nextConfig)</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>remark and rehype plugins without serializable options cannot be used yet with <a href="#/docs/app/api-reference/turbopack">Turbopack</a>, because JavaScript functions can't be passed to Rust.</p>
</blockquote>
<h2 id="deep-dive-how-do-you-transform-markdown-into-html">Deep Dive: How do you transform markdown into HTML?</h2>
<p>React does not natively understand markdown. The markdown plaintext needs to first be transformed into HTML. This can be accomplished with <code>remark</code> and <code>rehype</code>.</p>
<p><code>remark</code> is an ecosystem of tools around markdown. <code>rehype</code> is the same, but for HTML. For example, the following code snippet transforms markdown into HTML:</p>
<pre data-lang="js"><code>import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import rehypeSanitize from 'rehype-sanitize'
import rehypeStringify from 'rehype-stringify'

main()

async function main() {
  const file = await unified()
    .use(remarkParse) // Convert into markdown AST
    .use(remarkRehype) // Transform to HTML AST
    .use(rehypeSanitize) // Sanitize HTML input
    .use(rehypeStringify) // Convert AST into serialized HTML
    .process('Hello, Next.js!')

  console.log(String(file)) // &lt;p&gt;Hello, Next.js!&lt;/p&gt;
}</code></pre>
<p>The <code>remark</code> and <code>rehype</code> ecosystem contains plugins for <a href="https://github.com/atomiks/rehype-pretty-code">syntax highlighting</a>, <a href="https://github.com/rehypejs/rehype-autolink-headings">linking headings</a>, <a href="https://github.com/remarkjs/remark-toc">generating a table of contents</a>, and more.</p>
<p>When using <code>@next/mdx</code> as shown above, you <strong>do not</strong> need to use <code>remark</code> or <code>rehype</code> directly, as it is handled for you. We're describing it here for a deeper understanding of what the <code>@next/mdx</code> package is doing underneath.</p>
<h2 id="using-the-rust-based-mdx-compiler-experimental">Using the Rust-based MDX compiler (experimental)</h2>
<p>Next.js supports a new MDX compiler written in Rust. This compiler is still experimental and is not recommended for production use. To use the new compiler, you need to configure <code>next.config.js</code> when you pass it to <code>withMDX</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = withMDX({
  experimental: {
    mdxRs: true,
  },
})</code></pre>
<p><code>mdxRs</code> also accepts an object to configure how to transform mdx files.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = withMDX({
  experimental: {
    mdxRs: {
      jsxRuntime?: string            // Custom jsx runtime
      jsxImportSource?: string       // Custom jsx import source,
      providerImportSource?: string  // Module providing a \`useMDXComponents\` context
      mdxType?: 'gfm' | 'commonmark' // Configure what kind of mdx syntax will be used to parse &amp; transform
    },
  },
})</code></pre>
<h2 id="helpful-links">Helpful Links</h2>
<ul>
<li><a href="https://mdxjs.com">MDX</a></li>
<li><a href="https://www.npmjs.com/package/@next/mdx"><code>@next/mdx</code></a></li>
<li><a href="https://github.com/remarkjs/remark">remark</a></li>
<li><a href="https://github.com/rehypejs/rehype">rehype</a></li>
<li><a href="https://markdoc.dev/docs/nextjs">Markdoc</a></li>
</ul>
`
})
