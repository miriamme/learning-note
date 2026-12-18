registerDocument("/docs/app/api-reference/functions/generate-metadata", {
  ko: `<p><code>metadata</code> 객체 또는 <code>generateMetadata</code> 함수를 사용하여 <code>metadata</code>을 정의할 수 있습니다.</p>
<h2 id="the-metadata-object"><code>metadata</code> 객체</h2>
<p>정적 메타데이터를 정의하려면 <code>layout.js</code> 또는 <code>page.js</code> 파일에서 <code>Metadata</code> 객체를 내보내십시오. <a href="#/docs/app/api-reference/functions/generate-metadata#metadata-fields">↗ Metadata object</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '...',
  description: '...',
}

export default function Page() {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  title: '...',
  description: '...',
}

export default function Page() {}</code></pre>
<blockquote>
<p>지원된 옵션의 전체 목록에 대한 Metadata 필드를 참조하십시오. <a href="#/docs/app/api-reference/functions/generate-metadata#metadata-fields">↗ Metadata Fields</a></p>
</blockquote>
<h2 id="generatemetadata-function"><code>generateMetadata</code> 기능</h2>
<p>동적 메타데이터는 현재 경로 매개 변수, 외부 데이터, 또는 부모 세그먼트의 메타데이터와 같은 동적 정보에 따라 <code>Metadata</code> 객체를 반환하는 생성물<code>Metadata</code> 함수를 내보내기하여 설정할 수 있습니다. <a href="#/docs/app/api-reference/functions/generate-metadata#metadata-fields">↗ Metadata object</a></p>
<p><code>generateMetadata</code>을 해결하는 것은 페이지 렌더링의 일부입니다. 페이지가 미리 렌더링 될 수 있고 <code>generateMetadata</code>은 동적 동작을 소개하지 않는 경우, 결과 메타데이터는 페이지의 초기 HTML에 포함되어 있습니다.</p>
<p>그렇지 않으면 <code>generateMetadata</code>에서 해결 된 메타 데이터는 초기 UI를 전송 한 후 스트림 할 수 있습니다. <a href="#/docs/app/api-reference/functions/generate-metadata#streaming-metadata">↗ can be streamed</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>import type { Metadata, ResolvingMetadata } from 'next'

type Props = {
  params: Promise&lt;{ id: string }&gt;
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise&lt;Metadata&gt; {
  // read route params
  const { id } = await params

  // fetch data
  const product = await fetch(\`https://.../\${id}\`).then((res) =&gt; res.json())

  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || []

  return {
    title: product.title,
    openGraph: {
      images: ['/some-specific-page-image.jpg', ...previousImages],
    },
  }
}

export default function Page({ params, searchParams }: Props) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>export async function generateMetadata({ params, searchParams }, parent) {
  // read route params
  const { id } = await params

  // fetch data
  const product = await fetch(\`https://.../\${id}\`).then((res) =&gt; res.json())

  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || []

  return {
    title: product.title,
    openGraph: {
      images: ['/some-specific-page-image.jpg', ...previousImages],
    },
  }
}

export default function Page({ params, searchParams }) {}</code></pre>
<p><code>params</code> 및 <code>searchParams</code>의 유형 완료를 위해, 당신은 페이지와 레이아웃을 위해 <a href="#/docs/app/api-reference/file-conventions/page#page-props-helper">PageProps&lt;'/route'&gt;</a> 또는 <a href="#/docs/app/api-reference/file-conventions/layout#layout-props-helper">LayoutProps&lt;'/route'&gt;</a>와 첫 번째 인수를 각각 입력 할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>메타데이터는 <code>layout.js</code> 및 <code>page.js</code> 파일에 추가될 수 있습니다.</li>
<li>Next.js는 자동으로 메타데이터를 해결하고, 페이지에 관련된 <code>&lt;head&gt;</code> 태그를 만듭니다.</li>
<li><code>metadata</code> 객체와 <code>generateMetadata</code> 함수 내보내기는 Server 컴포넌트에서만 지원됩니다.</li>
<li><code>metadata</code> 객체와 <code>generateMetadata</code> 함수를 모두 같은 경로 세그먼트에서 내보내지 못합니다.</li>
<li><code>generateMetadata</code> 내부 <code>fetch</code> 요청은 createMetadata, <code>generateStaticParams</code>, layouts, Pages 및 Server Components를 통해 동일한 데이터를 자동으로 측정합니다. <a href="#/docs/app/glossary#memoization">↗ memoized</a></li>
<li>React <code>cache</code>은 <code>fetch</code>가 사용할 수 없는 경우 사용할 수 있습니다. <a href="https://react.dev/reference/react/cache">↗ cache can be used</a></li>
<li><code>metadata</code> 또는 <code>generateMetadata</code>의 페이지의 명시된 <code>openGraph.images</code> 또는 <code>twitter.images</code> 속성은 동일한 세그먼트에 해당 파일 기반 이미지를 부여하거나 부모 세그먼트에서 상속합니다. <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#precedence-with-metadata-exports">↗ file-based images</a></li>
</ul>
</blockquote>
<h2 id="why-generatemetadata-is-server-component-only"><code>generateMetadata</code>은 Server Component만</h2>
<p><code>generateMetadata</code> 및 <code>metadata</code> 내보내기은 메타데이터가 페이지 컴포넌트가 렌더링되기 전에 서버에 해결되어야하기 때문에 서버 컴포넌트에서만 지원됩니다. 이것은 Next.js가 초기 HTML 응답에 메타 데이터를 포함 할 수 있습니다.</p>
<p>클라이언트 컴포넌트를 사용하려면 서버 컴포넌트로 <code>page.tsx</code>을 유지하고 별도의 파일에 클라이언트 컴포넌트 논리를 이동합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import type { Metadata } from 'next'
import { InteractiveComponent } from './interactive-component'

export const metadata: Metadata = {
  title: 'My Page',
}

export default function Page() {
  return &lt;InteractiveComponent /&gt;
}</code></pre>
<pre data-lang='tsx title="app/interactive-component.tsx"'><code>'use client'

export function InteractiveComponent() {
  // Client-side interactivity (hooks, event handlers, etc.)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { InteractiveComponent } from './interactive-component'

export const metadata = {
  title: 'My Page',
}

export default function Page() {
  return &lt;InteractiveComponent /&gt;
}</code></pre>
<pre data-lang='jsx title="app/interactive-component.js"'><code>'use client'

export function InteractiveComponent() {
  // Client-side interactivity (hooks, event handlers, etc.)
}</code></pre>
<h2 id="reference">레퍼런스</h2>
<h3 id="parameters">매개변수</h3>
<p><code>generateMetadata</code> 기능은 다음과 같은 매개 변수를 허용합니다.</p>
<ul>
<li><p><code>props</code> - 현재 경로의 매개 변수를 포함하는 객체:</p>
<ul>
<li><p><code>params</code> - 세그먼트 <code>generateMetadata</code>에 아래로 루트 세그먼트에서 동적 경로 매개 변수 객체를 포함하는 객체는 호출됩니다. 예: <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic route parameters</a></p>
<table>
<thead>
<tr>
<th>경로</th>
<th>URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/shop/[slug]/page.js</code></td>
<td><code>/shop/1</code></td>
<td><code>{ slug: '1' }</code></td>
</tr>
<tr>
<td><code>app/shop/[tag]/[item]/page.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>{ tag: '1', item: '2' }</code></td>
</tr>
<tr>
<td><code>app/shop/[...slug]/page.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>{ slug: ['1', '2'] }</code></td>
</tr>
</tbody></table>
</li>
<li><p><code>searchParams</code> - 현재 URL의 검색 매개 변수를 포함하는 객체. 예: <a href="https://developer.mozilla.org/docs/Learn/Common_questions/What_is_a_URL#parameters">↗ search params</a></p>
<table>
<thead>
<tr>
<th>URL</th>
<th><code>searchParams</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>/shop?a=1</code></td>
<td><code>{ a: '1' }</code></td>
</tr>
<tr>
<td><code>/shop?a=1&amp;b=2</code></td>
<td><code>{ a: '1', b: '2' }</code></td>
</tr>
<tr>
<td><code>/shop?a=1&amp;a=2</code></td>
<td><code>{ a: ['1', '2'] }</code></td>
</tr>
</tbody></table>
</li>
</ul>
</li>
<li><p><code>parent</code> - <code>parent</code> 경로 세그먼트에서 해결 된 메타 데이터의 약속.</p>
</li>
</ul>
<h3 id="returns">반환값</h3>
<p><code>generateMetadata</code>은 <code>Metadata</code> 객체를 하나 이상의 메타데이터 필드를 반환해야 합니다. <a href="#/docs/app/api-reference/functions/generate-metadata#metadata-fields">↗ Metadata object</a></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>metadata</code>이 요청 정보에 의존하지 않으면 <code>generateMetadata</code>보다 정적 <a href="#/docs/app/api-reference/functions/generate-metadata#the-metadata-object">metadata 객체</a>를 사용하여 정의해야 합니다.</li>
<li><code>fetch</code> 요청은 <code>generateMetadata</code>, <code>generateStaticParams</code>, Layouts, Pages, Server Components에서 동일한 데이터를 자동으로 측정합니다. <code>fetch</code>가 사용할 수 없는 경우 React 캐시를 사용할 수 있습니다. <a href="https://react.dev/reference/react/cache">↗ cache can be used</a></li>
<li><code>searchParams</code>은 <code>page.js</code> 세그먼트에서만 사용할 수 있습니다.</li>
<li><a href="#/docs/app/api-reference/functions/redirect">redirect()</a> 및 <a href="#/docs/app/api-reference/functions/not-found">notFound()</a> Next.js 방법은 <code>generateMetadata</code> 내부에서 사용할 수 있습니다.</li>
</ul>
</blockquote>
<h2 id="metadata-fields">Metadata Fields</h2>
<p>동일한 필드는 <code>generateMetadata</code>로 반환된 정적 <code>metadata</code> 객체와 객체에 사용할 수 있습니다. 필드는 선택 사항이며 필요에 따라 결합 될 수 있습니다.</p>
<p><code>themeColor</code>, <code>colorScheme</code> 및 <code>viewport</code> 설정을 <code>viewport</code> 또는 <code>generateViewport</code>로 구성하십시오. 해당 <code>metadata</code> 필드는 deprecated입니다. <a href="#/docs/app/api-reference/functions/generate-viewport">↗ themeColor , colorScheme , and viewport settings</a></p>
<h3 id="title"><code>title</code></h3>
<p><code>title</code> 속성은 문서의 <code>title</code>을 설정하는 데 사용됩니다. 간단한 문자열 또는 옵션 템플릿 객체로 정의 할 수 있습니다. <a href="#/docs/app/api-reference/functions/generate-metadata#string">↗ string</a> <a href="#/docs/app/api-reference/functions/generate-metadata#template">↗ template object</a></p>
<h4 id="string">문자열</h4>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  title: 'Next.js',
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;title&gt;Next.js&lt;/title&gt;</code></pre>
<h4 id="default"><code>default</code></h4>
<p><code>title.default</code>은 <code>title</code>를 정의하지 않는 아동 경로 세그먼트에 fallback <code>title</code>를 제공하도록 사용될 수 있습니다.</p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Acme',
  },
}</code></pre>
<pre data-lang='tsx title="app/about/page.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {}

// Output: &lt;title&gt;Acme&lt;/title&gt;</code></pre>
<h4 id="template"><code>template</code></h4>
<p><code>title.template</code>은 children 경로 세그먼트에서 정의 된 <code>titles</code>에 접두사 또는 스프릭스를 추가하는 데 사용될 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    template: '%s | Acme',
    default: 'Acme', // a default is required when creating a template
  },
}</code></pre>
<pre data-lang='tsx title="app/about/page.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
}

// Output: &lt;title&gt;About | Acme&lt;/title&gt;</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export const metadata = {
  title: {
    template: '%s | Acme',
    default: 'Acme', // a default is required when creating a template
  },
}</code></pre>
<pre data-lang='jsx title="app/about/page.js"'><code>export const metadata = {
  title: 'About',
}

// Output: &lt;title&gt;About | Acme&lt;/title&gt;</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>title.template</code>은 children 경로 세그먼트에 적용하고 그 세그먼트가 정의되지 않습니다. 즉,<ul>
<li><code>title.default</code>은 <code>title.template</code>를 추가할 때 필요합니다.</li>
<li><code>title.template</code>은 <code>layout.js</code>에서 정의된 <code>title</code>는 <code>page.js</code>의 동일한 경로 세그먼트에 정의되지 않습니다.</li>
<li><code>title.template</code>은 <code>page.js</code>에서 정의된 페이지가 항상 용어 정의 (그것은 어떤 children 경로 세그먼트가 없습니다) 때문에 효과가 없습니다.</li>
</ul>
</li>
<li><code>title.template</code>은 <code>title</code> 또는 <code>title.default</code>을 정의하지 않은 경우 효과가 없습니다.</li>
</ul>
</blockquote>
<h4 id="absolute"><code>absolute</code></h4>
<p><code>title.absolute</code>은 <code>title.template</code>를 무시하는 타이틀을 제공 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    template: '%s | Acme',
  },
}</code></pre>
<pre data-lang='tsx title="app/about/page.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    absolute: 'About',
  },
}

// Output: &lt;title&gt;About&lt;/title&gt;</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export const metadata = {
  title: {
    template: '%s | Acme',
  },
}</code></pre>
<pre data-lang='jsx title="app/about/page.js"'><code>export const metadata = {
  title: {
    absolute: 'About',
  },
}

// Output: &lt;title&gt;About&lt;/title&gt;</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>layout.js</code><ul>
<li><code>title</code> (string) 및 <code>title.default</code>는 children 세그먼트에 대한 기본 <code>title</code>을 정의합니다 (그는 자신의 <code>title</code>). 그것은 존재하는 경우 가장 가까운 부모 세그먼트에서 <code>title.template</code>를 augment 할 것입니다.</li>
<li><code>title.absolute</code>은 children 세그먼트의 기본 제목을 정의합니다. 그것은 부모 세그먼트에서 <code>title.template</code>를 무시합니다.</li>
<li><code>title.template</code>은 children 세그먼트에 대한 새로운 제목 템플릿을 정의합니다.</li>
</ul>
</li>
<li><code>page.js</code><ul>
<li>페이지가 자신의 제목을 정의하지 않는 경우 가장 가까운 부모가 해결 된 제목을 사용할 수 있습니다.</li>
<li><code>title</code> (string) 은 경로를 정의합니다. 존재하면 가장 가까운 부모 세그먼트에서 augment <code>title.template</code> 을 호출합니다.</li>
<li><code>title.absolute</code>은 경로 제목을 정의합니다. 그것은 부모 세그먼트에서 <code>title.template</code>를 무시합니다.</li>
<li><code>title.template</code>은 <code>page.js</code>의 효과는 페이지가 항상 경로의 용어화 세그먼트이기 때문에 없습니다.</li>
</ul>
</li>
</ul>
</blockquote>
<h3 id="description"><code>description</code></h3>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  description: 'The React Framework for the Web',
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="description" content="The React Framework for the Web" /&gt;</code></pre>
<h3 id="other-fields">다른 필드</h3>
<p>문서 메타데이터를 사용하여 페이지에 대한 애플리케이션, 저자 및 키워드를 식별 할 수 있습니다. <a href="https://html.spec.whatwg.org/multipage/semantics.html#standard-metadata-names">↗ document metadata</a></p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  generator: 'Next.js',
  applicationName: 'Next.js',
  referrer: 'origin-when-cross-origin',
  keywords: ['Next.js', 'React', 'JavaScript'],
  authors: [{ name: 'Seb' }, { name: 'Josh', url: 'https://nextjs.org' }],
  creator: 'Jiachi Liu',
  publisher: 'Sebastian Markbåge',
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="application-name" content="Next.js" /&gt;
&lt;meta name="author" content="Seb" /&gt;
&lt;link rel="author" href="https://nextjs.org" /&gt;
&lt;meta name="author" content="Josh" /&gt;
&lt;meta name="generator" content="Next.js" /&gt;
&lt;meta name="keywords" content="Next.js,React,JavaScript" /&gt;
&lt;meta name="referrer" content="origin-when-cross-origin" /&gt;
&lt;meta name="creator" content="Jiachi Liu" /&gt;
&lt;meta name="publisher" content="Sebastian Markbåge" /&gt;</code></pre>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>Accepted 입력</th>
</tr>
</thead>
<tbody><tr>
<td><code>applicationName</code>, 생성기, 제작자, 출판사</td>
<td><code>string</code></td>
</tr>
<tr>
<td><code>authors</code></td>
<td><code>{ name?: string, url?: string | URL }</code> 또는 이러한 개체의 배열</td>
</tr>
<tr>
<td><code>keywords</code></td>
<td><code>string</code> 또는 <code>string[]</code>; 배열은 commas와 결합됩니다</td>
</tr>
<tr>
<td><code>referrer</code></td>
<td>지원되는 참조 정책 <a href="https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/meta/name/referrer">↗ referrer policy</a></td>
</tr>
</tbody></table>
<p><code>referrer</code>는 <code>'no-referrer'</code>, <code>'origin'</code>, <code>'no-referrer-when-downgrade'</code>, <code>'origin-when-cross-origin'</code>, <code>'same-origin'</code>, <code>'strict-origin'</code>, <code>'strict-origin-when-cross-origin'</code>을 허용합니다.</p>
<h3 id="metadatabase"><code>metadataBase</code></h3>
<p><code>metadataBase</code>는 절대 <code>URL</code> 문자열 또는 <code>URL</code> 인스턴스를 허용합니다. 완전히 자격이 된 <code>URL</code>을 요구하는 메타 데이터 필드에 대한 기본 <code>URL</code> 접두사를 설정합니다.</p>
<ul>
<li><code>metadataBase</code>은 현재 경로 세그먼트에서 정의된 URL 기반 <code>metadata</code> 필드를 허용하고 그 이외의 필수 절대 URL 대신 상대 경로를 사용하는 경우 아래.</li>
<li>필드의 상대 경로는 <code>metadataBase</code>로 구성되어 완전 자격이 된 URL을 형성합니다.</li>
</ul>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  metadataBase: new URL('https://acme.com'),
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en-US',
      'de-DE': '/de-DE',
    },
  },
  openGraph: {
    images: '/og-image.png',
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="canonical" href="https://acme.com" /&gt;
&lt;link rel="alternate" hreflang="en-US" href="https://acme.com/en-US" /&gt;
&lt;link rel="alternate" hreflang="de-DE" href="https://acme.com/de-DE" /&gt;
&lt;meta property="og:image" content="https://acme.com/og-image.png" /&gt;</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>metadataBase</code>은 일반적으로 루트 <code>app/layout.js</code>에 설정되어 모든 경로의 URL 기반 <code>metadata</code> 필드에 적용됩니다.</li>
<li><code>generateMetadata</code>이 <code>'use cache'</code>를 사용하면, 반환 값은 serializable이어야 합니다. <code>URL</code> 인스턴스는 Cache Functions에 의해 지원되지 않습니다. <code>metadataBase</code>과 같은 값은 문자열로 반환되어야 합니다 (예를 들어 <code>url.toString()</code>). <a href="#/docs/app/api-reference/directives/use-cache#serialization">use cache serialization requirements</a>를 참조하십시오.</li>
<li><code>metadataBase</code>은 하위 도메인 e.g. <code>https://app.acme.com</code> 또는 기본 경로 e.g. <code>https://acme.com/start/from/here</code>을 포함 할 수 있습니다.</li>
<li><code>metadata</code> 필드가 절대 URL을 제공하는 경우 <code>metadataBase</code>는 무시됩니다.</li>
<li><code>metadataBase</code>을 명시적으로 상대 URL을 사용할 때 설정하십시오. 그것없이, 소셜 이미지는 낙하산을 사용하며 경고를 생성 할 수 있습니다. 다른 URL 필드는 상대를 유지할 수 있습니다.</li>
<li>Next.js는 <code>metadataBase</code> (예 : <code>https://acme.com/</code>)과 상대적인 필드 (예 : <code>/path</code>) 사이의 중복 슬래시를 정상화합니다 (예 : <code>https://acme.com/path</code>)</li>
</ul>
</blockquote>
<h4 id="url-composition">URL 구성</h4>
<p>URL 구성은 기본 디렉터리의 트랜지션을 통해 개발자가 의도합니다.</p>
<ul>
<li><code>metadataBase</code>과 <code>metadata</code> 필드 사이의 썰물이 정상화됩니다.</li>
<li><code>metadata</code> 필드의 "absolute" 경로 (일반적으로 전체 URL 경로를 대체 할 것)는 "relative" 경로로 처리됩니다 (<code>metadataBase</code>의 끝에서 시작).</li>
</ul>
<p>예를 들어, 다음 <code>metadataBase</code>을 주었다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://acme.com'),
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export const metadata = {
  metadataBase: new URL('https://acme.com'),
}</code></pre>
<p><code>metadataBase</code> 위를 상속한 <code>metadata</code> 필드는 다음과 같이 자신의 값을 설정한다.</p>
<table>
<thead>
<tr>
<th><code>metadata</code> 필드</th>
<th>해결 된 URL</th>
</tr>
</thead>
<tbody><tr>
<td><code>/</code></td>
<td><code>https://acme.com</code></td>
</tr>
<tr>
<td><code>./</code></td>
<td><code>https://acme.com</code></td>
</tr>
<tr>
<td><code>payments</code></td>
<td><code>https://acme.com/payments</code></td>
</tr>
<tr>
<td><code>/payments</code></td>
<td><code>https://acme.com/payments</code></td>
</tr>
<tr>
<td><code>./payments</code></td>
<td><code>https://acme.com/payments</code></td>
</tr>
<tr>
<td><code>../payments</code></td>
<td><code>https://acme.com/payments</code></td>
</tr>
<tr>
<td><code>https://beta.acme.com/payments</code></td>
<td><code>https://beta.acme.com/payments</code></td>
</tr>
</tbody></table>
<h3 id="formatdetection"><code>formatDetection</code></h3>
<p><code>formatDetection</code>은 boolean <code>telephone</code>, <code>date</code>, <code>address</code>, <code>email</code> 및 <code>url</code> 필드를 허용합니다. <code>false</code> 필드를 <code>key=no</code> 지시어를 추가합니다. <code>true</code> 및 omitted 필드는 지시사항이 없습니다. <code>telephone</code> 감지 동작을 위한 Apple의 형식 감지 참조를 참조하십시오. <a href="https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariHTMLRef/Articles/MetaTags.html">↗ format-detection reference</a></p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="format-detection" content="telephone=no, address=no, email=no" /&gt;</code></pre>
<h3 id="opengraph"><code>openGraph</code></h3>
<p><code>openGraph</code>은 페이지에 오픈 그래프 메타데이터를 구성합니다. <a href="#/docs/app/api-reference/functions/generate-metadata#metadatabase">metadataBase</a>가 설정되면 이미지 URL은 절대로 또는 상대적일 수 있습니다. 오디오 및 비디오의 절대 URL을 사용하십시오. <a href="https://ogp.me/">↗ Open Graph metadata</a></p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  openGraph: {
    title: 'Next.js',
    description: 'The React Framework for the Web',
    url: 'https://nextjs.org',
    type: 'website',
    images: [{ url: 'https://nextjs.org/og.png', width: 800, height: 600 }],
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="og:title" content="Next.js" /&gt;
&lt;meta property="og:description" content="The React Framework for the Web" /&gt;
&lt;meta property="og:url" content="https://nextjs.org" /&gt;
&lt;meta property="og:type" content="website" /&gt;
&lt;meta property="og:image" content="https://nextjs.org/og.png" /&gt;
&lt;meta property="og:image:width" content="800" /&gt;
&lt;meta property="og:image:height" content="600" /&gt;</code></pre>
<h4 id="open-graph-fields">Open Graph 필드</h4>
<p>모든 오픈 그래프 유형은이 필드를 수락합니다. 속성 의미와 요구 사항에 대한 오픈 그래프 프로토콜을 참조하십시오. <a href="https://ogp.me/#metadata">↗ Open Graph protocol</a></p>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>Accepted 입력</th>
</tr>
</thead>
<tbody><tr>
<td><code>title</code></td>
<td><code>string</code> 또는 제목 객체 <a href="#/docs/app/api-reference/functions/generate-metadata#title">↗ title object</a></td>
</tr>
<tr>
<td>기술, 사이트 이름, Locale, <code>countryName</code></td>
<td><code>string</code></td>
</tr>
<tr>
<td><code>url</code></td>
<td><code>string</code> 또는 <code>URL</code></td>
</tr>
<tr>
<td><code>alternateLocale</code>, 이메일, 전화Numbers, 팩스Numbers</td>
<td><code>string</code> 또는 <code>string[]</code></td>
</tr>
<tr>
<td><code>determiner</code></td>
<td><code>'a'</code>, <code>'an'</code>, <code>'the'</code>, <code>'auto'</code>, <code>''</code> (태그를 미끼)</td>
</tr>
<tr>
<td><code>ttl</code></td>
<td><code>number</code></td>
</tr>
<tr>
<td>이미지, 오디오, 비디오</td>
<td><code>URL</code> 문자열, <code>URL</code>, 미디어 디지터, 또는 이러한 값의 배열</td>
</tr>
</tbody></table>
<h4 id="open-graph-media-descriptors">Open Graph 미디어 디텍터</h4>
<p>미디어 디지터는 필요한 <code>url</code> 및 옵션 구조적 특성을 수용합니다. <a href="https://ogp.me/#structured">↗ structured properties</a></p>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>타입</th>
<th>Applies</th>
</tr>
</thead>
<tbody><tr>
<td>URL, <code>secureUrl</code></td>
<td><code>string</code> 또는 <code>URL</code></td>
<td>이미지, 오디오, 비디오</td>
</tr>
<tr>
<td><code>type</code></td>
<td><code>string</code></td>
<td>이미지, 오디오, 비디오</td>
</tr>
<tr>
<td>폭, 높이</td>
<td><code>string</code> 또는 <code>number</code></td>
<td>이미지, 비디오</td>
</tr>
<tr>
<td><code>alt</code></td>
<td><code>string</code></td>
<td>이미지</td>
</tr>
</tbody></table>
<p>관계 이미지 URL은 <a href="#/docs/app/api-reference/functions/generate-metadata#metadatabase">metadataBase</a>로 해결됩니다. 오디오 및 비디오의 절대 URL을 사용하십시오.</p>
<h4 id="open-graph-types">Open Graph 유형</h4>
<p><a href="https://ogp.me/#types">Open Graph object type</a>에 대한 필드를 추가하려면 <code>type</code>을 설정합니다. 예를 들어:</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  openGraph: {
    type: 'article',
    publishedTime: '2026-01-01T00:00:00.000Z',
    authors: ['https://example.com/authors/ada'],
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="og:type" content="article" /&gt;
&lt;meta property="article:published_time" content="2026-01-01T00:00:00.000Z" /&gt;
&lt;meta property="article:author" content="https://example.com/authors/ada" /&gt;</code></pre>
<blockquote>
<p>알아 두기</p>
<p>이미지 파일에서 Open Graph 이미지 메타데이터를 생성하기 위해 파일 기반 Metadata API를 사용합니다. <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#image-files-jpg-png-gif">↗ file-based Metadata API</a></p>
</blockquote>
<p>다음 표는 다음 필드를 나열합니다. Next.js는 각 <code>type</code>에 대한 지원. 모든 유형은 일반 오픈 그래프 필드를 받아들입니다. <a href="#/docs/app/api-reference/functions/generate-metadata#open-graph-fields">↗ common Open Graph fields</a></p>
<table>
<thead>
<tr>
<th><code>type</code></th>
<th>추가 필드</th>
</tr>
</thead>
<tbody><tr>
<td><code>'website'</code></td>
<td>아무도</td>
</tr>
<tr>
<td><code>'article'</code></td>
<td><code>publishedTime</code>, <code>modifiedTime</code>, <code>expirationTime</code>, <code>authors</code>, <code>section</code>, <code>tags</code> 등</td>
</tr>
<tr>
<td><code>'book'</code></td>
<td><code>isbn</code>, <code>releaseDate</code>, 저자, 태그</td>
</tr>
<tr>
<td><code>'profile'</code></td>
<td><code>firstName</code>, <code>lastName</code>, 사용자 이름, 성별</td>
</tr>
<tr>
<td><code>'music.song'</code></td>
<td>기간, 앨범, 음악가들</td>
</tr>
<tr>
<td><code>'music.album'</code></td>
<td>노래, 음악가, <code>releaseDate</code></td>
</tr>
<tr>
<td><code>'music.playlist'</code></td>
<td>노래, 제작자</td>
</tr>
<tr>
<td><code>'music.radio_station'</code></td>
<td><code>creators</code></td>
</tr>
<tr>
<td><code>'video.movie'</code></td>
<td><code>actors</code>, <code>directors</code>, <code>writers</code>, <code>duration</code>, <code>releaseDate</code>, <code>tags</code> 등</td>
</tr>
<tr>
<td><code>'video.episode'</code></td>
<td><code>actors</code>, <code>directors</code>, <code>writers</code>, <code>duration</code>, <code>releaseDate</code>, <code>tags</code>, <code>series</code></td>
</tr>
<tr>
<td><code>'video.tv_show'</code></td>
<td>아무도</td>
</tr>
<tr>
<td><code>'video.other'</code></td>
<td>아무도</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th>Type-specific 필드</th>
<th>Accepted 입력</th>
</tr>
</thead>
<tbody><tr>
<td>시간, 변경시간, 만료시간, 릴리스일</td>
<td>Date/time string</td>
</tr>
<tr>
<td><code>isbn</code>, <code>section</code>, <code>firstName</code>, <code>lastName</code>, <code>username</code>, <code>gender</code> 등</td>
<td><code>string</code></td>
</tr>
<tr>
<td><code>duration</code></td>
<td><code>number</code></td>
</tr>
<tr>
<td><code>tags</code></td>
<td><code>string</code> 또는 <code>string[]</code></td>
</tr>
<tr>
<td><code>authors</code>, <code>musicians</code>, <code>creators</code>, <code>directors</code>, <code>writers</code> 등</td>
<td><code>string</code>, <code>URL</code> 또는 하나의 배열</td>
</tr>
<tr>
<td><code>series</code></td>
<td><code>string</code> 또는 <code>URL</code></td>
</tr>
<tr>
<td>앨범, 노래</td>
<td><code>string</code>, <code>URL</code>, <code>{ url: string | URL, disc?: number, track?: number }</code> 또는 이 값의 배열</td>
</tr>
<tr>
<td><code>actors</code></td>
<td><code>string</code>, <code>URL</code>, <code>{ url: string | URL, role?: string }</code> 또는 이 값의 배열</td>
</tr>
</tbody></table>
<p>Next.js 맵은 <code>modifiedTime</code>과 <code>article:modified_time</code>와 같은 프로토콜 속성에 낙관 된 필드 이름을 올렸습니다.</p>
<h3 id="robots"><code>robots</code></h3>
<p><code>robots</code>은 페이지에 대한 크롤러 지침을 설정합니다. <code>googleBot</code>를 사용하여 Googlebot에 대한 별도의 지침을 제공합니다.</p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="robots" content="index, follow" /&gt;
&lt;meta
  name="googlebot"
  content="index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1"
/&gt;</code></pre>
<h4 id="robots-fields">로봇 필드</h4>
<p><code>robots</code>과 <code>googleBot</code> 모두는 지시 문자열 또는 객체를 받아들입니다. 그들의 객체 필드는 아래에 나열되어 있습니다. <code>robots</code> 객체만 <code>googleBot</code> 필드를 받아들입니다.</p>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>Accepted 입력</th>
</tr>
</thead>
<tbody><tr>
<td>인덱스</td>
<td><code>boolean</code></td>
</tr>
<tr>
<td><code>noarchive</code>, <code>nosnippet</code>, <code>noimageindex</code>, <code>nocache</code>, <code>notranslate</code>, <code>indexifembedded</code>, <code>nositelinkssearchbox</code></td>
<td><code>boolean</code></td>
</tr>
<tr>
<td><code>unavailable_after</code></td>
<td><code>string</code></td>
</tr>
<tr>
<td><code>'max-video-preview'</code></td>
<td><code>number</code> 또는 <code>string</code></td>
</tr>
<tr>
<td><code>'max-image-preview'</code></td>
<td><code>'none'</code>, <code>'standard'</code> 또는 <code>'large'</code></td>
</tr>
<tr>
<td><code>'max-snippet'</code></td>
<td><code>number</code></td>
</tr>
<tr>
<td><code>googleBot</code></td>
<td><code>string</code> 또는 크롤러 지시 객체</td>
</tr>
</tbody></table>
<p><code>index</code> 및 <code>follow</code>의 경우 <code>false</code>는 <code>noindex</code> 및 <code>nofollow</code>를 방출합니다. 다른 불린 필드는 <code>true</code>이 될 때만 지침을 방출합니다. 탈선 객체 키 <code>noindex</code> 및 <code>nofollow</code>는 불린 옵션을 허용하지 않습니다.</p>
<p>Google의 로봇 메타 태그 참조를 참조하십시오. 지침 의미와 Googlebot 지원. Next.js는 구성 된 태그를 방출; 각 크롤러는 그것을 존중하는 지시를 결정한다. <a href="https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag">↗ robots meta tag reference</a></p>
<h3 id="icons"><code>icons</code></h3>
<p><code>icons</code> 아이콘 링크 추가, 범주에 의해 그룹화:</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  icons: {
    icon: [
      { url: '/icon.png' },
      { url: '/icon-dark.png', media: '(prefers-color-scheme: dark)' },
    ],
    shortcut: '/shortcut-icon.png',
    apple: '/apple-icon.png',
    other: { rel: 'mask-icon', url: '/mask-icon.svg', color: '#000000' },
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="shortcut icon" href="/shortcut-icon.png" /&gt;
&lt;link rel="icon" href="/icon.png" /&gt;
&lt;link rel="icon" href="/icon-dark.png" media="(prefers-color-scheme: dark)" /&gt;
&lt;link rel="apple-touch-icon" href="/apple-icon.png" /&gt;
&lt;link rel="mask-icon" href="/mask-icon.svg" color="#000000" /&gt;</code></pre>
<blockquote>
<p>알아 두기</p>
<p>이미지 파일에서 메타데이터를 생성하기 위해 파일 기반 Metadata API를 사용합니다. <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#image-files-ico-jpg-png">↗ file-based Metadata API</a></p>
</blockquote>
<h4 id="icon-categories-and-descriptors">Icon 카테고리와 descriptors</h4>
<p><code>icons</code>은 <code>URL</code> 문자열, <code>URL</code> 인스턴스, <code>URL</code>/문자 배열, 또는 범주 객체를 허용합니다. 각 범주는 단일 항목 또는 배열을 수용합니다. <code>other</code>는 디지터만 허용됩니다.</p>
<table>
<thead>
<tr>
<th>(주)삼성</th>
<th>기본 <code>rel</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>icon</code></td>
<td><code>icon</code></td>
</tr>
<tr>
<td><code>shortcut</code></td>
<td><code>shortcut icon</code></td>
</tr>
<tr>
<td><code>apple</code></td>
<td><code>apple-touch-icon</code></td>
</tr>
<tr>
<td><code>other</code></td>
<td><code>icon</code></td>
</tr>
</tbody></table>
<p>descriptor의 <code>url</code>만 필요합니다. 명시된 <code>rel</code>는 카테고리를 기본적으로 부여합니다. 속성의 의미를 위한 <code>&lt;link&gt;</code> 참조를 참조하십시오. <a href="https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/link#attributes">↗ &lt;link&gt; reference</a></p>
<table>
<thead>
<tr>
<th>Descriptor 필드</th>
<th>타입</th>
</tr>
</thead>
<tbody><tr>
<td><code>url</code></td>
<td><code>string</code> 또는 <code>URL</code></td>
</tr>
<tr>
<td><code>type</code>, <code>sizes</code>, <code>color</code>, <code>rel</code>, <code>media</code> 등</td>
<td><code>string</code></td>
</tr>
<tr>
<td><code>fetchPriority</code></td>
<td><code>'high'</code>, <code>'low'</code> 또는 <code>'auto'</code></td>
</tr>
</tbody></table>
<h3 id="themecolor"><code>themeColor</code></h3>
<blockquote>
<p><strong>Deprecated:</strong></p>
<p><code>metadata</code>의 <code>themeColor</code> 옵션은 Next.js 14로 나타났습니다. 대신 <code>viewport</code> 구성을 사용하십시오. <a href="#/docs/app/api-reference/functions/generate-viewport">↗ viewport configuration</a></p>
</blockquote>
<h3 id="colorscheme"><code>colorScheme</code></h3>
<blockquote>
<p><strong>Deprecated:</strong></p>
<p><code>metadata</code>의 <code>colorScheme</code> 옵션은 Next.js 14로 나타났습니다. 대신 <code>viewport</code> 구성을 사용하십시오. <a href="#/docs/app/api-reference/functions/generate-viewport">↗ viewport configuration</a></p>
</blockquote>
<h3 id="manifest"><code>manifest</code></h3>
<p><code>manifest</code> 웹 앱 <code>manifest</code>에 대한 링크. <code>URL</code> 문자열 또는 <code>URL</code> 인스턴스를 허용한다. <a href="https://developer.mozilla.org/docs/Web/Manifest">↗ web app manifest</a></p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  manifest: 'https://nextjs.org/manifest.json',
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="manifest" href="https://nextjs.org/manifest.json" /&gt;</code></pre>
<h3 id="twitter"><code>twitter</code></h3>
<p><code>twitter</code>은 Twitter Card metadata를 구성합니다. <a href="#/docs/app/api-reference/functions/generate-metadata#metadatabase">metadataBase</a>가 설정되면 이미지 URL은 절대 또는 상대적일 수 있습니다.</p>
<p><code>card</code>을 <code>card</code> 타입으로 설정하십시오. 예를 들어, <code>'summary_large_image'</code>를 <code>card</code>을 큰 이미지로 사용합니다.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  twitter: {
    card: 'summary_large_image',
    title: 'Next.js',
    description: 'The React Framework for the Web',
    siteId: '1467726470533754880',
    creator: '@nextjs',
    creatorId: '1467726470533754880',
    images: ['https://nextjs.org/og.png'],
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="twitter:card" content="summary_large_image" /&gt;
&lt;meta name="twitter:site:id" content="1467726470533754880" /&gt;
&lt;meta name="twitter:creator" content="@nextjs" /&gt;
&lt;meta name="twitter:creator:id" content="1467726470533754880" /&gt;
&lt;meta name="twitter:title" content="Next.js" /&gt;
&lt;meta name="twitter:description" content="The React Framework for the Web" /&gt;
&lt;meta name="twitter:image" content="https://nextjs.org/og.png" /&gt;</code></pre>
<h4 id="twitter-fields">Twitter 필드</h4>
<p>모든 카드 유형은이 필드를 받아들입니다:</p>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>Accepted 입력</th>
</tr>
</thead>
<tbody><tr>
<td><code>card</code></td>
<td><code>'summary'</code>, <code>'summary_large_image'</code>, <code>'player'</code> 또는 <code>'app'</code></td>
</tr>
<tr>
<td><code>site</code>, <code>siteId</code>, <code>creator</code>, <code>creatorId</code>, <code>description</code> 등</td>
<td><code>string</code></td>
</tr>
<tr>
<td><code>title</code></td>
<td><code>string</code> 또는 제목 객체 <a href="#/docs/app/api-reference/functions/generate-metadata#title">↗ title object</a></td>
</tr>
<tr>
<td><code>images</code></td>
<td><code>URL</code> 문자열, <code>URL</code>, 이미지 디코더, 또는 이러한 값의 배열 <a href="#/docs/app/api-reference/functions/generate-metadata#twitter-image-descriptors">↗ image descriptor</a></td>
</tr>
</tbody></table>
<p>카드가 부유하면, <code>'summary_large_image'</code>를 사용해서 비비료 리스트 또는 <code>'summary'</code>로 전달할 때, 혹은 <code>'summary'</code>로 변경할 수 있습니다. 특정 카드 유형이 필요할 때 카드가 명시적으로 설정됩니다.</p>
<p><code>openGraph</code>이 구성될 때 <code>title</code>, <code>description</code> 및 이미지가 누락된 Twitter 필드를 대체할 수 있습니다. <code>openGraph</code> 또는 <code>twitter</code> 객체가 구성될 때, 누락된 소셜 타이틀과 설명은 문서의 <code>title</code> 및 <code>description</code>를 상속할 수 있습니다.</p>
<h4 id="player-cards">Player 카드</h4>
<p><code>card: 'player'</code>의 경우 미디어 플레이어 URL, 스트림 URL 및 <code>players</code>의 치수를 제공합니다. 여러 <code>players</code>의 이러한 개체의 배열을 사용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx | app/page.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  twitter: {
    card: 'player',
    players: {
      playerUrl: 'https://example.com/player',
      streamUrl: 'https://example.com/video.mp4',
      width: 1280,
      height: 720,
    },
  },
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.jsx | app/page.jsx"'><code>export const metadata = {
  twitter: {
    card: 'player',
    players: {
      playerUrl: 'https://example.com/player',
      streamUrl: 'https://example.com/video.mp4',
      width: 1280,
      height: 720,
    },
  },
}</code></pre>
<p>모든 4 플레이어 필드가 필요합니다. <code>playerUrl</code> 및 <code>streamUrl</code>는 절대 <code>URL</code> 문자열 또는 <code>URL</code> 인스턴스를 허용; <code>width</code> 및 <code>height</code>는 번호입니다.</p>
<h4 id="app-cards">App 카드</h4>
<p><code>card: 'app'</code>의 경우 <code>app</code> 객체를 제공합니다. <code>id</code> 및 <code>url</code> 맵은 옵션 <code>iphone</code>, <code>ipad</code> 및 <code>googleplay</code> 키를 허용합니다.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  twitter: {
    card: 'app',
    app: {
      name: 'Example App',
      id: {
        iphone: '123456789',
        ipad: '123456789',
        googleplay: 'com.example.app',
      },
      url: { iphone: 'https://example.com/app' },
    },
  },
}</code></pre>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>Accepted 입력</th>
</tr>
</thead>
<tbody><tr>
<td><code>id</code></td>
<td>필수지도. iPhone/iPad ID는 문자열이나 숫자를 받아들입니다. Google Play ID는 문자열을 받아들입니다.</td>
</tr>
<tr>
<td><code>url</code></td>
<td>절대 <code>URL</code> 문자열 또는 <code>URL</code> 인스턴스의 옵션 맵</td>
</tr>
<tr>
<td><code>name</code></td>
<td>모든 플랫폼에서 공유하는 옵션 <code>string</code></td>
</tr>
</tbody></table>
<h4 id="twitter-image-descriptors">Twitter 이미지 디코더</h4>
<p>Twitter 이미지 디코더는 오픈 그래프 이미지 디코더와 동일한 필드를 사용합니다. <code>url</code> 및 옵션 <code>alt</code>, <code>secureUrl</code>, <code>type</code>, <code>width</code> 및 <code>height</code>이 필요합니다. <a href="#/docs/app/api-reference/functions/generate-metadata#open-graph-media-descriptors">↗ Open Graph image descriptors</a></p>
<h3 id="viewport"><code>viewport</code></h3>
<blockquote>
<p><strong>Deprecated:</strong></p>
<p><code>metadata</code>의 <code>viewport</code> 옵션은 Next.js 14로 나타났습니다. 대신 <code>viewport</code> 구성을 사용하십시오. <a href="#/docs/app/api-reference/functions/generate-viewport">↗ viewport configuration</a></p>
</blockquote>
<h3 id="verification"><code>verification</code></h3>
<p><code>verification</code>은 <code>google</code>, <code>yahoo</code>, <code>yandex</code> 및 <code>me</code>를 지원합니다. 각 문자열, 숫자 또는 문자열/숫자의 배열을 허용합니다. <code>other</code>을 사용하여 동일한 값 양식에 추가 메타 이름을 맵핑합니다.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  verification: {
    google: 'google',
    yandex: 'yandex',
    yahoo: 'yahoo',
    me: ['my-email', 'my-link'],
    other: {
      'custom-verification': 'custom-token',
    },
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="google-site-verification" content="google" /&gt;
&lt;meta name="y_key" content="yahoo" /&gt;
&lt;meta name="yandex-verification" content="yandex" /&gt;
&lt;meta name="me" content="my-email" /&gt;
&lt;meta name="me" content="my-link" /&gt;
&lt;meta name="custom-verification" content="custom-token" /&gt;</code></pre>
<h3 id="applewebapp"><code>appleWebApp</code></h3>
<p><code>appleWebApp</code>은 제목, 시작 이미지 및 상태 표시 줄 스타일과 같은 웹 앱 메타 데이터를 구성합니다. 플랫폼 별 행동에 대한 Apple의 Safari 메타 데이터 참조를 참조하십시오. <a href="https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariHTMLRef/Articles/MetaTags.html">↗ Safari metadata reference</a></p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  appleWebApp: {
    title: 'Apple Web App',
    statusBarStyle: 'black-translucent',
    startupImage: [
      '/assets/startup/apple-touch-startup-image-768x1004.png',
      {
        url: '/assets/startup/apple-touch-startup-image-1536x2008.png',
        media: '(device-width: 768px) and (device-height: 1024px)',
      },
    ],
  },
}</code></pre>
<p><code>appleWebApp</code>은 <code>true</code>, <code>false</code> 또는 객체를 허용합니다. <code>true</code>는 웹 앱 기능을 가능하게합니다. <code>false</code>는 Apple 웹 앱 메타데이터를 미칩니다. 객체 필드는 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>타입</th>
<th>기본값</th>
</tr>
</thead>
<tbody><tr>
<td><code>capable</code></td>
<td><code>boolean</code></td>
<td><code>true</code> 객체가 공급될 때</td>
</tr>
<tr>
<td><code>title</code></td>
<td><code>string</code></td>
<td>아무도</td>
</tr>
<tr>
<td><code>startupImage</code></td>
<td>URL 문자열, <code>{ url: string, media?: string }</code>, 또는 하나의 배열</td>
<td>아무도</td>
</tr>
<tr>
<td><code>statusBarStyle</code></td>
<td><code>'default'</code>, <code>'black'</code> 또는 <code>'black-translucent'</code></td>
<td><code>'default'</code></td>
</tr>
</tbody></table>
<h3 id="itunes"><code>itunes</code></h3>
<p><code>itunes</code>을 사용하여 <code>apple-itunes-app</code> Smart App 배너를 구성하십시오. <a href="https://developer.apple.com/documentation/webkit/promoting-apps-with-smart-app-banners">↗ Smart App Banner</a></p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  itunes: {
    appId: 'myAppStoreID',
    appArgument: 'myAppArgument',
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta
  name="apple-itunes-app"
  content="app-id=myAppStoreID, app-argument=myAppArgument"
/&gt;</code></pre>
<p><code>appId</code>은 필수 문자열입니다. <code>appArgument</code> 문자열 옵션은 <a href="#/docs/app/api-reference/functions/generate-metadata#metadatabase">metadataBase</a> 및 현재 루트를 사용하여 해결됩니다.</p>
<h3 id="alternates"><code>alternates</code></h3>
<p><code>alternates</code>은 번역 및 RSS 피드와 같은 페이지의 canonical URL 및 다른 버전에 대한 링크를 추가합니다.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  alternates: {
    canonical: { url: 'https://nextjs.org', title: 'Next.js' },
    languages: {
      'en-US': 'https://nextjs.org/en-US',
      'de-DE': 'https://nextjs.org/de-DE',
      'x-default': 'https://nextjs.org',
    },
    media: {
      'only screen and (max-width: 600px)': 'https://nextjs.org/mobile',
    },
    types: {
      'application/rss+xml': [
        { url: 'https://nextjs.org/rss', title: 'RSS feed' },
      ],
    },
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="canonical" href="https://nextjs.org" title="Next.js" /&gt;
&lt;link rel="alternate" hreflang="en-US" href="https://nextjs.org/en-US" /&gt;
&lt;link rel="alternate" hreflang="de-DE" href="https://nextjs.org/de-DE" /&gt;
&lt;link rel="alternate" hreflang="x-default" href="https://nextjs.org" /&gt;
&lt;link
  rel="alternate"
  media="only screen and (max-width: 600px)"
  href="https://nextjs.org/mobile"
/&gt;
&lt;link
  rel="alternate"
  type="application/rss+xml"
  href="https://nextjs.org/rss"
  title="RSS feed"
/&gt;</code></pre>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>Accepted 입력</th>
</tr>
</thead>
<tbody><tr>
<td><code>canonical</code></td>
<td><code>URL</code> 문자열, <code>URL</code> 또는 <code>{ url: string | URL, title?: string }</code></td>
</tr>
<tr>
<td><code>languages</code></td>
<td>언어 코드의지도 (<code>'x-default'</code>)를 <code>URL</code> 문자열, <code>URL</code> 또는 디코더 배열에 포함</td>
</tr>
<tr>
<td><code>media</code></td>
<td><code>URL</code> 문자열, <code>URL</code> 또는 디코더 배열에 미디어 쿼리의지도</td>
</tr>
<tr>
<td><code>types</code></td>
<td><code>URL</code> 문자열, <code>URL</code>, 또는 디지터 배열에 대한 내용 유형의지도</td>
</tr>
</tbody></table>
<p>지도에서 설명자는 <code>{ url: string | URL, title?: string }</code>을 사용합니다. 옵션 설명자 <code>title</code>는 링크에 <code>title</code> 속성을 추가합니다. 동일한 맵 키에 대한 여러 링크를 제공하는 배열을 사용합니다.</p>
<h3 id="applinks"><code>appLinks</code></h3>
<p><code>appLinks</code>은 페이지의 기본 앱 목적지를 설명합니다. 앱 지원 플랫폼을 구성하십시오.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  appLinks: {
    ios: {
      url: 'https://nextjs.org/ios',
      app_store_id: 'app_store_id',
    },
    android: {
      package: 'com.example.android/package',
      app_name: 'app_name_android',
    },
    web: {
      url: 'https://nextjs.org/web',
      should_fallback: true,
    },
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="al:ios:url" content="https://nextjs.org/ios" /&gt;
&lt;meta property="al:ios:app_store_id" content="app_store_id" /&gt;
&lt;meta property="al:android:package" content="com.example.android/package" /&gt;
&lt;meta property="al:android:app_name" content="app_name_android" /&gt;
&lt;meta property="al:web:url" content="https://nextjs.org/web" /&gt;
&lt;meta property="al:web:should_fallback" content="true" /&gt;</code></pre>
<p>각 플랫폼은 원고 또는 원고의 배열을 허용합니다. Descriptor 필드는 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>플랫폼</th>
<th>필수 필드</th>
<th>선택 필드</th>
</tr>
</thead>
<tbody><tr>
<td><code>ios</code>, 아이폰, 아이패드</td>
<td><code>url</code> (<code>string</code> 또는 <code>URL</code>)</td>
<td><code>app_store_id</code> (<code>string</code> 또는 <code>number</code>), <code>app_name</code> (<code>string</code>)</td>
</tr>
<tr>
<td><code>android</code></td>
<td><code>package</code> (<code>string</code>)</td>
<td><code>url</code> (<code>string</code> 또는 <code>URL</code>), <code>class</code> (<code>string</code>), <code>app_name</code> (<code>string</code>)</td>
</tr>
<tr>
<td><code>windows_phone</code>, 윈도우, 윈도우_대문</td>
<td><code>url</code> (<code>string</code> 또는 <code>URL</code>)</td>
<td><code>app_id</code> (<code>string</code>), <code>app_name</code> (<code>string</code>)</td>
</tr>
<tr>
<td><code>web</code></td>
<td><code>url</code> (<code>string</code> 또는 <code>URL</code>)</td>
<td><code>should_fallback</code> (<code>boolean</code>)</td>
</tr>
</tbody></table>
<p>각 분야는 <code>al:iphone:app_name</code> 또는 <code>al:windows:app_id</code>와 같은 <code>al:&lt;platform&gt;:&lt;field&gt;</code>를 방출합니다.</p>
<h3 id="archives"><code>archives</code></h3>
<p><code>archives</code>는 기록, 문서, 또는 역사 관심의 다른 자료의 수집에 대한 링크 (출처). 문자열 또는 문자열의 배열을 받아들입니다. <a href="https://www.w3.org/TR/2011/WD-html5-20110113/links.html#rel-archives">↗ source</a></p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  archives: ['https://nextjs.org/13'],
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="archives" href="https://nextjs.org/13" /&gt;</code></pre>
<h3 id="assets"><code>assets</code></h3>
<p><code>assets</code>는 문자열이나 문자열의 배열을 허용합니다.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  assets: ['https://nextjs.org/assets'],
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="assets" href="https://nextjs.org/assets" /&gt;</code></pre>
<h3 id="bookmarks"><code>bookmarks</code></h3>
<p><code>bookmarks</code>는 문자열이나 문자열의 배열을 허용합니다.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  bookmarks: ['https://nextjs.org/13'],
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="bookmarks" href="https://nextjs.org/13" /&gt;</code></pre>
<h3 id="pagination"><code>pagination</code></h3>
<p><code>pagination</code>은 <code>previous</code> 및 <code>next</code> 페이지에 대한 링크입니다. <code>previous</code> 및 <code>next</code> 필드는 각 문자열 또는 <code>URL</code>을 허용하고 <code>rel="prev"</code> 및 <code>rel="next"</code> 링크를 방출합니다.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  pagination: {
    previous: 'https://nextjs.org/blog?page=1',
    next: 'https://nextjs.org/blog?page=3',
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="prev" href="https://nextjs.org/blog?page=1" /&gt;
&lt;link rel="next" href="https://nextjs.org/blog?page=3" /&gt;</code></pre>
<h3 id="abstract"><code>abstract</code></h3>
<p>요약문자는 문자열을 허용하고 <code>&lt;meta name="abstract" content="..." /&gt;</code>를 방출합니다. 이 필드를 초래하는 <a href="#/docs/app/api-reference/functions/generate-metadata#description">설명</a>.</p>
<h3 id="classification"><code>classification</code></h3>
<p><code>classification</code>은 문자열을 허용하고 <code>&lt;meta name="classification" content="..." /&gt;</code>를 방출합니다.</p>
<h3 id="category"><code>category</code></h3>
<p><code>category</code>은 문자열을 허용하고 <code>category</code> 메타 태그를 방출합니다.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  category: 'technology',
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="category" content="technology" /&gt;</code></pre>
<h3 id="facebook"><code>facebook</code></h3>
<p><code>facebook.appId</code>은 문자열을 받아들입니다. <code>facebook.admins</code>는 문자열이나 문자열 배열을 받아들입니다. <code>appId</code>과 <code>admins</code>의 배열을 모두 태그 세트를 방출합니다. 플랫폼 요구 사항에 대한 Facebook 참조를 참조하십시오. <a href="https://developers.facebook.com/docs/plugins/comments/#moderation-setup-instructions">↗ Facebook reference</a></p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  facebook: {
    appId: '12345678',
    admins: ['12345678', '87654321'],
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="fb:app_id" content="12345678" /&gt;
&lt;meta property="fb:admins" content="12345678" /&gt;
&lt;meta property="fb:admins" content="87654321" /&gt;</code></pre>
<h3 id="pinterest"><code>pinterest</code></h3>
<p><code>pinterest.richPin</code>을 사용하여 <a href="https://developers.pinterest.com/docs/web-features/rich-pins-overview/">Pinterest Rich Pins</a>를 활성화하거나 비활성화하십시오. 불린이나 문자열을 허용하고 <code>pinterest-rich-pin</code> 메타 태그를 방출합니다.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  pinterest: {
    richPin: true,
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="pinterest-rich-pin" content="true" /&gt;</code></pre>
<h3 id="other"><code>other</code></h3>
<p>사용자 정의 메타 태그에 대한 <code>other</code>을 사용합니다. 값은 문자열, 숫자 또는 배열이 될 수 있습니다. 배열은 동일한 이름과 여러 태그를 방출 :</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  other: {
    custom: ['meta1', 'meta2'],
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="custom" content="meta1" /&gt; &lt;meta name="custom" content="meta2" /&gt;</code></pre>
<h2 id="types">유형</h2>
<p><code>Metadata</code> 타입을 사용하여 메타데이터에 타입의 안전을 추가할 수 있습니다. IDE에서 내장형 TypeScript 플러그인을 사용하는 경우, 수동으로 유형을 추가할 필요가 없지만, 원하는 경우도 명시적으로 추가할 수 있습니다. <a href="#/docs/app/api-reference/config/typescript">↗ built-in TypeScript plugin</a></p>
<h3 id="metadata-object"><code>metadata</code> 객체</h3>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Next.js',
}</code></pre>
<h3 id="generatemetadata-function-1"><code>generateMetadata</code> 기능</h3>
<h4 id="regular-function">정규 함수</h4>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Metadata } from 'next'

export function generateMetadata(): Metadata {
  return {
    title: 'Next.js',
  }
}</code></pre>
<h4 id="async-function">Async 함수</h4>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Metadata } from 'next'

export async function generateMetadata(): Promise&lt;Metadata&gt; {
  return {
    title: 'Next.js',
  }
}</code></pre>
<h4 id="with-segment-props">세그먼트 props와</h4>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Metadata } from 'next'

type Props = {
  params: Promise&lt;{ id: string }&gt;
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}

export function generateMetadata({ params, searchParams }: Props): Metadata {
  return {
    title: 'Next.js',
  }
}

export default function Page({ params, searchParams }: Props) {}</code></pre>
<h4 id="with-parent-metadata">부모 메타데이터와</h4>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Metadata, ResolvingMetadata } from 'next'

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise&lt;Metadata&gt; {
  return {
    title: 'Next.js',
  }
}</code></pre>
<h4 id="javascript-projects">JavaScript Projects</h4>
<p>JavaScript 프로젝트의 경우, JSDoc을 사용하여 유형의 안전을 추가할 수 있습니다.</p>
<pre data-lang='js title="layout.js | page.js"'><code>/** @type {import("next").Metadata} */
export const metadata = {
  title: 'Next.js',
}</code></pre>
<h2 id="unsupported-metadata">지원되지 않은 메타 데이터</h2>
<p>레거시 최상위 키 <code>apple-touch-fullscreen</code> 및 <code>apple-touch-icon-precomposed</code>는 값이 부과되지 않습니다. <code>appleWebApp</code> 및 <code>icons.apple</code>를 각각 사용합니다. 아이콘 디지터 <code>rel</code>는 별도의 링크 속성입니다.</p>
<p>다음 메타데이터 유형은 현재 내장된 지원이 없습니다. 그러나 레이아웃이나 페이지 자체에서 렌더링할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>Metadata</th>
<th>추천</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;meta http-equiv="..."&gt;</code></td>
<td><a href="#/docs/app/api-reference/functions/redirect">redirect()</a>, <a href="#/docs/app/api-reference/file-conventions/proxy#nextresponse">프록시</a>, 보안 헤더를 통해 적절한 HTTP 헤더를 사용하십시오. <a href="#/docs/app/api-reference/config/next-config-js/headers">↗ Security Headers</a></td>
</tr>
<tr>
<td><code>&lt;base&gt;</code></td>
<td>레이아웃 또는 페이지 자체에 태그를 렌더링합니다.</td>
</tr>
<tr>
<td><code>&lt;noscript&gt;</code></td>
<td>레이아웃 또는 페이지 자체에 태그를 렌더링합니다.</td>
</tr>
<tr>
<td><code>&lt;style&gt;</code></td>
<td>Next.js에서 스타일링에 대해 자세히 알아보세요. <a href="#/docs/app/getting-started/css">↗ styling in Next.js</a></td>
</tr>
<tr>
<td><code>&lt;script&gt;</code></td>
<td>스크립트를 사용하여 더 알아보기. <a href="#/docs/app/guides/scripts">↗ using scripts</a></td>
</tr>
<tr>
<td><code>&lt;link rel="stylesheet" /&gt;</code></td>
<td><code>import</code> 스타일 시트는 레이아웃 또는 페이지 자체에서 직접.</td>
</tr>
<tr>
<td><code>&lt;link rel="preload" /&gt;</code></td>
<td>ReactDOM 사전 로드 메서드 사용 <a href="#/docs/app/api-reference/functions/generate-metadata#link-relpreload">↗ ReactDOM preload method</a></td>
</tr>
<tr>
<td><code>&lt;link rel="preconnect" /&gt;</code></td>
<td>ReactDOM preconnect 메소드 사용 <a href="#/docs/app/api-reference/functions/generate-metadata#link-relpreconnect">↗ ReactDOM preconnect method</a></td>
</tr>
<tr>
<td><code>&lt;link rel="dns-prefetch" /&gt;</code></td>
<td>ReactDOM prefetchDNS 메소드 사용 <a href="#/docs/app/api-reference/functions/generate-metadata#link-reldns-prefetch">↗ ReactDOM prefetchDNS method</a></td>
</tr>
</tbody></table>
<h2 id="resource-hints">자원 힌트</h2>
<p><code>&lt;link&gt;</code> 요소에는 외부 리소스가 필요할 가능성이있는 브라우저에 힌트에 사용될 수있는 <code>rel</code> 키워드가 있습니다. 브라우저는 키워드에 따라 사전로드 최적화를 적용하는이 정보를 사용합니다.</p>
<p>Metadata API가 직접 이 힌트를 지원하지 않는 동안, 당신은 안전하게 문서의 <code>&lt;head&gt;</code>로 삽입하는 새로운 <code>ReactDOM</code> 방법을 사용할 수 있습니다. <a href="https://github.com/facebook/react/pull/26237">↗ ReactDOM methods</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/preload-resources.tsx"'><code>'use client'

import ReactDOM from 'react-dom'

export function PreloadResources() {
  ReactDOM.preload('...', { as: '...' })
  ReactDOM.preconnect('...', { crossOrigin: '...' })
  ReactDOM.prefetchDNS('...')

  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/preload-resources.js"'><code>'use client'

import ReactDOM from 'react-dom'

export function PreloadResources() {
  ReactDOM.preload('...', { as: '...' })
  ReactDOM.preconnect('...', { crossOrigin: '...' })
  ReactDOM.prefetchDNS('...')

  return '...'
}</code></pre>
<h3 id="link-relpreload"><code>&lt;link rel="preload"&gt;</code></h3>
<p>페이지 렌더링 (browser) 수명주기에서 초기 리소스를로드하십시오. <a href="https://developer.mozilla.org/docs/Web/HTML/Attributes/rel/preload">MDN Docs</a>.</p>
<pre data-lang="tsx"><code>ReactDOM.preload(href: string, options: { as: string })</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="preload" href="..." as="..." /&gt;</code></pre>
<h3 id="link-relpreconnect"><code>&lt;link rel="preconnect"&gt;</code></h3>
<p>통상적으로 기원에 대한 연결을 시작. <a href="https://developer.mozilla.org/docs/Web/HTML/Attributes/rel/preconnect">MDN Docs</a>.</p>
<pre data-lang="tsx"><code>ReactDOM.preconnect(href: string, options?: { crossOrigin?: string })</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="preconnect" href="..." crossorigin /&gt;</code></pre>
<h3 id="link-reldns-prefetch"><code>&lt;link rel="dns-prefetch"&gt;</code></h3>
<p>리소스가 요청되기 전에 도메인 이름을 해결하는 것은 예외입니다. <a href="https://developer.mozilla.org/docs/Web/HTML/Attributes/rel/dns-prefetch">MDN Docs</a>.</p>
<pre data-lang="tsx"><code>ReactDOM.prefetchDNS(href: string)</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="dns-prefetch" href="..." /&gt;</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>이 방법은 현재 초기 페이지로드에 여전히 Server Side Rendered 인 Client Components에서만 지원됩니다.</li>
<li>Next.js는 <code>next/font</code>, <code>next/image</code> 및 <code>next/script</code>과 같은 내장 기능을 자동으로 처리하는 관련 리소스 힌트를 처리합니다.</li>
</ul>
</blockquote>
<h2 id="behavior">동작 방식</h2>
<h3 id="default-fields">기본 필드</h3>
<p>항상 루트가 메타데이터를 정의하지 않는 경우에도 두 개의 기본 <code>meta</code> 태그가 있습니다.</p>
<ul>
<li><a href="https://developer.mozilla.org/docs/Web/HTML/Element/meta#attr-charset">meta charset tag</a>는 웹 사이트에 문자 인코딩을 설정합니다.</li>
<li><a href="https://developer.mozilla.org/docs/Web/HTML/Viewport_meta_tag">meta viewport tag</a>는 다른 장치를 위해 조정하기 위하여 웹사이트에 대한 전망 항구 폭과 가늠자를 놓습니다.</li>
</ul>
<pre data-lang="html"><code>&lt;meta charset="utf-8" /&gt;
&lt;meta name="viewport" content="width=device-width, initial-scale=1" /&gt;</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>viewport</code> 객체 또는 <code>generateViewport</code> 함수를 사용하여 기본 <code>viewport</code> 메타 태그를 사용자 정의 할 수 있습니다. <a href="#/docs/app/api-reference/functions/generate-viewport">↗ viewport object or generateViewport function</a></p>
</blockquote>
<h3 id="streaming-metadata">metadata를 스트리밍</h3>
<p>Metadata 스트리밍을 통해 Next.js를 렌더링하고 <code>generateMetadata</code>을 완료하지 않고 브라우저에 초기 UI를 전송할 수 있습니다.</p>
<p><code>generateMetadata</code>이 해결되면, 결과 메타데이터 태그가 <code>&lt;body&gt;</code> 태그에 부합됩니다. 우리는 메타데이터가 JavaScript를 실행하고 전체 DOM (예 : <code>Googlebot</code>)을 검사하는 봇에 의해 올바르게 해석된다는 것을 확인했습니다.</p>
<p>HTML-limited bots를 사용하면 JavaScript를 실행할 수 없습니다. <code>facebookexternalhit</code>), Next.js는 응답을 시작하기 전에 <code>generateMetadata</code>를 기다립니다. resulting metadata는 <code>&lt;head&gt;</code> 태그에서 사용할 수 있습니다. <code>generateMetadata</code>가 해결한 후, Next.js는 응답을 시작하고 나머지 페이지 콘텐츠를 스트림 할 수 있습니다.</p>
<p>Next.js는 사용자 에이전트 헤더를 찾고해서 HTML 제한 봇을 자동으로 감지합니다. Next.js config 파일에서 <a href="#/docs/app/api-reference/config/next-config-js/htmlLimitedBots">htmlLimitedBots</a> 옵션을 사용하여 기본 사용자 에이전트 목록을 무시할 수 있습니다. <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/shared/lib/router/utils/html-bots.ts">↗ User Agent list</a></p>
<p>완전히 Metadata를 해제하려면:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const config: NextConfig = {
  htmlLimitedBots: /.*/,
}

export default config</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  htmlLimitedBots: /.*/,
}</code></pre>
<p>스트리밍 메타데이터는 <a href="https://developer.mozilla.org/docs/Glossary/Time_to_first_byte">TTFB</a>를 감소시키고 <a href="https://developer.mozilla.org/docs/Glossary/Largest_contentful_paint">LCP</a> 시간을 낮추는 데 도움이 될 수 있도록 감지된 성능을 향상 시킵니다.</p>
<p><code>htmlLimitedBots</code>을 오버레이는 더 긴 응답 시간으로 이어질 수 있었습니다. 메타데이터를 스트리밍하는 것은 고급 기능이며, 기본은 대부분의 경우 충분해야 합니다.</p>
<h3 id="with-cache-components">캐시 컴포넌트와</h3>
<p>Cache 컴포넌트이 활성화되면 <code>generateMetadata</code>은 다른 컴포넌트과 동일한 규칙을 따릅니다. 메타데이터가 실행 시간 데이터 (<code>cookies()</code>, <code>headers()</code>, <code>params</code>, <code>searchParams</code>)에 액세스하거나 uncached 데이터 fetching을 수행하면 시간을 요청할 수 있습니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<p>Next.js 핸들이 페이지의 나머지 부분에 따라 달라집니다.</p>
<ul>
<li>다른 부품도 요청 시간을 갖는 경우: Prerendering은 다른 deferred 내용과의 정적 쉘 및 메타데이터 스트림을 생성합니다.</li>
<li>페이지 또는 레이아웃이 완전히 사전 정의되면: Next.js는 명시적인 선택이 필요합니다: 가능한 한, 또는 deferred 렌더링이 의도적 인 신호가 있는 경우 데이터를 캐시하십시오.</li>
</ul>
<p>페이지의 나머지는 완전히 사전 렌더링 할 수 없습니다 동안 실행시에 메타 데이터를 스트리밍. 이 행동을 보장하기 위해 의도적, 오류는 페이지 또는 레이아웃이 처리 될 필요가있는 것을 나타내는.</p>
<p>이 문제를 해결하려면 두 가지 옵션이 있습니다. 메타데이터가 외부 데이터에 의존하지만 실행 데이터가 아니라 <code>use cache</code>을 사용합니다.</p>
<pre data-lang='tsx highlight={2} title="app/page.tsx"'><code>export async function generateMetadata() {
  'use cache'
  const { title, description } = await db.query('site-metadata')
  return { title, description }
}</code></pre>
<p>metadata가 정품적으로 runtime 데이터를 필요로한다면 동적 마커 컴포넌트를 페이지에 추가하십시오.</p>
<pre data-lang='tsx highlight={11-14,19,31} title="app/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { connection } from 'next/server'

export async function generateMetadata() {
  const token = (await cookies()).get('token')?.value
  // ... use token to fetch personalized metadata
  return { title: 'Personalized Title' }
}

const Connection = async () =&gt; {
  await connection()
  return null
}

async function DynamicMarker() {
  return (
    &lt;Suspense fallback={null}&gt;
      &lt;Connection /&gt;
    &lt;/Suspense&gt;
  )
}

export default function Page() {
  // DO NOT place await connection() here
  // doing so prevents the article tag content from
  // being included in the static shell
  return (
    &lt;&gt;
      &lt;article&gt;Static content&lt;/article&gt;
      &lt;DynamicMarker /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><code>DynamicMarker</code> 컴포넌트는 아무것도 렌더링하지만 Next.js 페이지를 의도적 동적 콘텐츠를합니다. 빈 fallback은 마커에 대한 로딩 UI를 추가하지 않고 정적 콘텐츠 사전 렌더링을 할 수 있습니다. <a href="#/docs/app/guides/streaming#choosing-a-fallback">↗ empty fallback</a></p>
<p>다음을 참조하십시오.js는 <code>generateMetadata()</code> 및 Next.js에서 실행된 실행 데이터가 전체 수정 옵션 및 거래 오프에 대한 <code>generateMetadata()</code>에서 공개되지 않은 데이터를 보여줍니다. <a href="https://nextjs.org/docs/messages/blocking-prerender-metadata-runtime">↗ Next.js encountered runtime data in generateMetadata()</a> <a href="https://nextjs.org/docs/messages/blocking-prerender-metadata-dynamic">↗ Next.js encountered uncached data in generateMetadata()</a></p>
<h3 id="ordering">Ordering</h3>
<p>Metadata는 최종 <code>page.js</code> 세그먼트에 가까운 세그먼트로 루트 세그먼트에서 시작된 순서로 평가됩니다. 예를 들어:</p>
<ol>
<li><code>app/layout.tsx</code> (루트 레이아웃)</li>
<li><code>app/blog/layout.tsx</code> (제휴 블로그 레이아웃)</li>
<li><code>app/blog/[slug]/page.tsx</code> (블로그 페이지)</li>
</ol>
<h3 id="merging">Merging</h3>
<p>평가 순서에 따라, 동일한 경로에 있는 다수 세그먼트에서 내보내기된 메타데이터 목표는 얕게 경로의 마지막 메타데이터 산출을 형성하기 위하여 결합됩니다. 중복 열쇠는 그들의 주문에 근거를 둡니다. <a href="#/docs/app/api-reference/functions/generate-metadata#ordering">↗ evaluation order</a></p>
<p>이 의미는 <a href="#/docs/app/api-reference/functions/generate-metadata#opengraph">openGraph</a>과 <a href="#/docs/app/api-reference/functions/generate-metadata#robots">robots</a>와 같은 배열 된 필드와 메타데이터를 정의하는 이전 세그먼트에 정의되어 마지막 세그먼트에 의해 정의됩니다.</p>
<p><code>other</code> 필드는 예외입니다. 사용자 정의 태그 이름은 세그먼트를 통해 병합됩니다. 두 개의 세그먼트가 동일한 사용자 정의 태그 이름을 제공 할 때 나중에 값은 그 이름에 대한 이전 값을 대체합니다.</p>
<h4 id="overwriting-fields">Overwriting 필드</h4>
<pre data-lang='jsx title="app/layout.js"'><code>export const metadata = {
  title: 'Acme',
  openGraph: {
    title: 'Acme',
    description: 'Acme is a...',
  },
}</code></pre>
<pre data-lang='jsx title="app/blog/page.js"'><code>export const metadata = {
  title: 'Blog',
  openGraph: {
    title: 'Blog',
  },
}

// Output:
// &lt;title&gt;Blog&lt;/title&gt;
// &lt;meta property="og:title" content="Blog" /&gt;</code></pre>
<p>위의 예에서</p>
<ul>
<li><code>title</code> 에서 <code>app/layout.js</code> 대체 <code>title</code> 에 <code>app/blog/page.js</code>.</li>
<li><code>app/layout.js</code>의 모든 <code>openGraph</code> 필드는 <code>app/blog/page.js</code> 세트 <code>openGraph</code> 메타데이터가 <code>app/blog/page.js</code>로 대체됩니다. <code>openGraph.description</code>의 부재를 참고하십시오.</li>
</ul>
<p>다른 사람들과 구별하면서 세그먼트 사이의 일부 배열 필드를 공유하려면 별도의 변수로 끌어낼 수 있습니다.</p>
<pre data-lang='jsx title="app/shared-metadata.js"'><code>export const openGraphImage = { images: ['http://...'] }</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>import { openGraphImage } from './shared-metadata'

export const metadata = {
  openGraph: {
    ...openGraphImage,
    title: 'Home',
  },
}</code></pre>
<pre data-lang='jsx title="app/about/page.js"'><code>import { openGraphImage } from '../shared-metadata'

export const metadata = {
  openGraph: {
    ...openGraphImage,
    title: 'About',
  },
}</code></pre>
<p>위의 예에서 OG 이미지는 <code>app/layout.js</code>과 <code>app/about/page.js</code> 사이에 공유되며 제목이 다르지만.</p>
<h4 id="inheriting-fields">Inheriting 필드</h4>
<pre data-lang='jsx title="app/layout.js"'><code>export const metadata = {
  title: 'Acme',
  openGraph: {
    title: 'Acme',
    description: 'Acme is a...',
  },
}</code></pre>
<pre data-lang='jsx title="app/about/page.js"'><code>export const metadata = {
  title: 'About',
}

// Output:
// &lt;title&gt;About&lt;/title&gt;
// &lt;meta property="og:title" content="Acme" /&gt;
// &lt;meta property="og:description" content="Acme is a..." /&gt;</code></pre>
<p>지원하다</p>
<ul>
<li><code>title</code> 에서 <code>app/layout.js</code> 대체 <code>title</code> 에 <code>app/about/page.js</code>.</li>
<li><code>app/layout.js</code>의 모든 <code>openGraph</code> 필드는 <code>app/about/page.js</code>가 <code>openGraph</code> 메타데이터를 설정하지 않기 때문에 <code>app/about/page.js</code>에서 상속됩니다.</li>
</ul>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.2.0</code></td>
<td><code>generateMetadata</code>에 대한 스트리밍 지원 소개.</td>
</tr>
<tr>
<td><code>v14.0.0</code></td>
<td><code>viewport</code>, <code>themeColor</code> 및 <code>colorScheme</code>는 <code>viewport</code> 구성의 호의로 나뉩니다. <a href="#/docs/app/api-reference/functions/generate-viewport">↗ viewport configuration</a></td>
</tr>
<tr>
<td><code>v13.2.0</code></td>
<td><code>metadata</code> 및 <code>generateMetadata</code> 도입.</td>
</tr>
</tbody></table>
<h2 id="next-steps">다음 단계</h2>
<p>Metadata API 옵션 보기.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata">Metadata Files</a>: 메타데이터 파일 형식의 API 문서.</li>
<li><a href="#/docs/app/api-reference/functions/generate-viewport">generateViewport</a>: 생성된 API에 대한 참조.</li>
<li><a href="#/docs/app/getting-started/caching">캐싱</a> — 데이터와 UI를 캐시합니다.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Next.js에서 캐시 컴포넌트를 활성화하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>You can use the <code>metadata</code> object or the <code>generateMetadata</code> function to define metadata.</p>
<h2 id="the-metadata-object">The <code>metadata</code> object</h2>
<p>To define static metadata, export a <a href="#/docs/app/api-reference/functions/generate-metadata#metadata-fields"><code>Metadata</code> object</a> from a <code>layout.js</code> or <code>page.js</code> file.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '...',
  description: '...',
}

export default function Page() {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  title: '...',
  description: '...',
}

export default function Page() {}</code></pre>
<blockquote>
<p>See the <a href="#/docs/app/api-reference/functions/generate-metadata#metadata-fields">Metadata Fields</a> for a complete list of supported options.</p>
</blockquote>
<h2 id="generatemetadata-function"><code>generateMetadata</code> function</h2>
<p>Dynamic metadata depends on <strong>dynamic information</strong>, such as the current route parameters, external data, or <code>metadata</code> in parent segments, can be set by exporting a <code>generateMetadata</code> function that returns a <a href="#/docs/app/api-reference/functions/generate-metadata#metadata-fields"><code>Metadata</code> object</a>.</p>
<p>Resolving <code>generateMetadata</code> is part of rendering the page. If the page can be prerendered and <code>generateMetadata</code> doesn't introduce dynamic behavior, the resulting metadata is included in the page's initial HTML.</p>
<p>Otherwise the metadata resolved from <code>generateMetadata</code> <a href="#/docs/app/api-reference/functions/generate-metadata#streaming-metadata">can be streamed</a> after sending the initial UI.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/page.tsx"'><code>import type { Metadata, ResolvingMetadata } from 'next'

type Props = {
  params: Promise&lt;{ id: string }&gt;
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise&lt;Metadata&gt; {
  // read route params
  const { id } = await params

  // fetch data
  const product = await fetch(\`https://.../\${id}\`).then((res) =&gt; res.json())

  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || []

  return {
    title: product.title,
    openGraph: {
      images: ['/some-specific-page-image.jpg', ...previousImages],
    },
  }
}

export default function Page({ params, searchParams }: Props) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/page.js"'><code>export async function generateMetadata({ params, searchParams }, parent) {
  // read route params
  const { id } = await params

  // fetch data
  const product = await fetch(\`https://.../\${id}\`).then((res) =&gt; res.json())

  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || []

  return {
    title: product.title,
    openGraph: {
      images: ['/some-specific-page-image.jpg', ...previousImages],
    },
  }
}

export default function Page({ params, searchParams }) {}</code></pre>
<p>For type completion of <code>params</code> and <code>searchParams</code>, you can type the first argument with <a href="#/docs/app/api-reference/file-conventions/page#page-props-helper"><code>PageProps&lt;'/route'&gt;</code></a> or <a href="#/docs/app/api-reference/file-conventions/layout#layout-props-helper"><code>LayoutProps&lt;'/route'&gt;</code></a> for pages and layouts respectively.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Metadata can be added to <code>layout.js</code> and <code>page.js</code> files.</li>
<li>Next.js will automatically resolve the metadata, and create the relevant <code>&lt;head&gt;</code> tags for the page.</li>
<li>The <code>metadata</code> object and <code>generateMetadata</code> function exports are <strong>only supported in Server Components</strong>.</li>
<li>You cannot export both the <code>metadata</code> object and <code>generateMetadata</code> function from the same route segment.</li>
<li><code>fetch</code> requests inside <code>generateMetadata</code> are automatically <a href="#/docs/app/glossary#memoization">memoized</a> for the same data across <code>generateMetadata</code>, <code>generateStaticParams</code>, Layouts, Pages, and Server Components.</li>
<li>React <a href="https://react.dev/reference/react/cache"><code>cache</code> can be used</a> if <code>fetch</code> is unavailable.</li>
<li>A page's explicit <code>openGraph.images</code> or <code>twitter.images</code> property from <code>metadata</code> or <code>generateMetadata</code> overrides the corresponding <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#precedence-with-metadata-exports">file-based images</a> in the same segment or inherited from parent segments.</li>
</ul>
</blockquote>
<h2 id="why-generatemetadata-is-server-component-only">Why <code>generateMetadata</code> is Server Component only</h2>
<p><code>generateMetadata</code> and the <code>metadata</code> export are only supported in Server Components because metadata must be resolved on the server before the page component is rendered. This allows Next.js to include the metadata in the initial HTML response.</p>
<p>If you need to use Client Component features, keep your <code>page.tsx</code> as a Server Component and move the Client Component logic to a separate file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import type { Metadata } from 'next'
import { InteractiveComponent } from './interactive-component'

export const metadata: Metadata = {
  title: 'My Page',
}

export default function Page() {
  return &lt;InteractiveComponent /&gt;
}</code></pre>
<pre data-lang='tsx title="app/interactive-component.tsx"'><code>'use client'

export function InteractiveComponent() {
  // Client-side interactivity (hooks, event handlers, etc.)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { InteractiveComponent } from './interactive-component'

export const metadata = {
  title: 'My Page',
}

export default function Page() {
  return &lt;InteractiveComponent /&gt;
}</code></pre>
<pre data-lang='jsx title="app/interactive-component.js"'><code>'use client'

export function InteractiveComponent() {
  // Client-side interactivity (hooks, event handlers, etc.)
}</code></pre>
<h2 id="reference">Reference</h2>
<h3 id="parameters">Parameters</h3>
<p><code>generateMetadata</code> function accepts the following parameters:</p>
<ul>
<li><p><code>props</code> - An object containing the parameters of the current route:</p>
<ul>
<li><p><code>params</code> - An object containing the <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic route parameters</a> object from the root segment down to the segment <code>generateMetadata</code> is called from. Examples:</p>
<table>
<thead>
<tr>
<th>Route</th>
<th>URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/shop/[slug]/page.js</code></td>
<td><code>/shop/1</code></td>
<td><code>{ slug: '1' }</code></td>
</tr>
<tr>
<td><code>app/shop/[tag]/[item]/page.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>{ tag: '1', item: '2' }</code></td>
</tr>
<tr>
<td><code>app/shop/[...slug]/page.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>{ slug: ['1', '2'] }</code></td>
</tr>
</tbody></table>
</li>
<li><p><code>searchParams</code> - An object containing the current URL's <a href="https://developer.mozilla.org/docs/Learn/Common_questions/What_is_a_URL#parameters">search params</a>. Examples:</p>
<table>
<thead>
<tr>
<th>URL</th>
<th><code>searchParams</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>/shop?a=1</code></td>
<td><code>{ a: '1' }</code></td>
</tr>
<tr>
<td><code>/shop?a=1&amp;b=2</code></td>
<td><code>{ a: '1', b: '2' }</code></td>
</tr>
<tr>
<td><code>/shop?a=1&amp;a=2</code></td>
<td><code>{ a: ['1', '2'] }</code></td>
</tr>
</tbody></table>
</li>
</ul>
</li>
<li><p><code>parent</code> - A promise of the resolved metadata from parent route segments.</p>
</li>
</ul>
<h3 id="returns">Returns</h3>
<p><code>generateMetadata</code> should return a <a href="#/docs/app/api-reference/functions/generate-metadata#metadata-fields"><code>Metadata</code> object</a> containing one or more metadata fields.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>If metadata doesn't depend on request information, it should be defined using the static <a href="#/docs/app/api-reference/functions/generate-metadata#the-metadata-object"><code>metadata</code> object</a> rather than <code>generateMetadata</code>.</li>
<li><code>fetch</code> requests are automatically memoized for the same data across <code>generateMetadata</code>, <code>generateStaticParams</code>, Layouts, Pages, and Server Components. React <a href="https://react.dev/reference/react/cache"><code>cache</code> can be used</a> if <code>fetch</code> is unavailable.</li>
<li><code>searchParams</code> are only available in <code>page.js</code> segments.</li>
<li>The <a href="#/docs/app/api-reference/functions/redirect"><code>redirect()</code></a> and <a href="#/docs/app/api-reference/functions/not-found"><code>notFound()</code></a> Next.js methods can also be used inside <code>generateMetadata</code>.</li>
</ul>
</blockquote>
<h2 id="metadata-fields">Metadata Fields</h2>
<p>The same fields are available to the static <code>metadata</code> object and the object returned by <code>generateMetadata</code>. Fields are optional and can be combined as needed.</p>
<p>Configure <a href="#/docs/app/api-reference/functions/generate-viewport"><code>themeColor</code>, <code>colorScheme</code>, and viewport settings</a> through <code>viewport</code> or <code>generateViewport</code>. The corresponding <code>metadata</code> fields are deprecated.</p>
<h3 id="title"><code>title</code></h3>
<p>The <code>title</code> attribute is used to set the title of the document. It can be defined as a simple <a href="#/docs/app/api-reference/functions/generate-metadata#string">string</a> or an optional <a href="#/docs/app/api-reference/functions/generate-metadata#template">template object</a>.</p>
<h4 id="string">String</h4>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  title: 'Next.js',
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;title&gt;Next.js&lt;/title&gt;</code></pre>
<h4 id="default"><code>default</code></h4>
<p><code>title.default</code> can be used to provide a <strong>fallback title</strong> to child route segments that don't define a <code>title</code>.</p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Acme',
  },
}</code></pre>
<pre data-lang='tsx title="app/about/page.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {}

// Output: &lt;title&gt;Acme&lt;/title&gt;</code></pre>
<h4 id="template"><code>template</code></h4>
<p><code>title.template</code> can be used to add a prefix or a suffix to <code>titles</code> defined in <strong>child</strong> route segments.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    template: '%s | Acme',
    default: 'Acme', // a default is required when creating a template
  },
}</code></pre>
<pre data-lang='tsx title="app/about/page.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
}

// Output: &lt;title&gt;About | Acme&lt;/title&gt;</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export const metadata = {
  title: {
    template: '%s | Acme',
    default: 'Acme', // a default is required when creating a template
  },
}</code></pre>
<pre data-lang='jsx title="app/about/page.js"'><code>export const metadata = {
  title: 'About',
}

// Output: &lt;title&gt;About | Acme&lt;/title&gt;</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><code>title.template</code> applies to <strong>child</strong> route segments and <strong>not</strong> the segment it's defined in. This means:<ul>
<li><code>title.default</code> is <strong>required</strong> when you add a <code>title.template</code>.</li>
<li><code>title.template</code> defined in <code>layout.js</code> will not apply to a <code>title</code> defined in a <code>page.js</code> of the same route segment.</li>
<li><code>title.template</code> defined in <code>page.js</code> has no effect because a page is always the terminating segment (it doesn't have any children route segments).</li>
</ul>
</li>
<li><code>title.template</code> has <strong>no effect</strong> if a route has not defined a <code>title</code> or <code>title.default</code>.</li>
</ul>
</blockquote>
<h4 id="absolute"><code>absolute</code></h4>
<p><code>title.absolute</code> can be used to provide a title that <strong>ignores</strong> <code>title.template</code> set in parent segments.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    template: '%s | Acme',
  },
}</code></pre>
<pre data-lang='tsx title="app/about/page.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    absolute: 'About',
  },
}

// Output: &lt;title&gt;About&lt;/title&gt;</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export const metadata = {
  title: {
    template: '%s | Acme',
  },
}</code></pre>
<pre data-lang='jsx title="app/about/page.js"'><code>export const metadata = {
  title: {
    absolute: 'About',
  },
}

// Output: &lt;title&gt;About&lt;/title&gt;</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><code>layout.js</code><ul>
<li><code>title</code> (string) and <code>title.default</code> define the default title for child segments (that do not define their own <code>title</code>). It will augment <code>title.template</code> from the closest parent segment if it exists.</li>
<li><code>title.absolute</code> defines the default title for child segments. It ignores <code>title.template</code> from parent segments.</li>
<li><code>title.template</code> defines a new title template for child segments.</li>
</ul>
</li>
<li><code>page.js</code><ul>
<li>If a page does not define its own title the closest parents resolved title will be used.</li>
<li><code>title</code> (string) defines the routes title. It will augment <code>title.template</code> from the closest parent segment if it exists.</li>
<li><code>title.absolute</code> defines the route title. It ignores <code>title.template</code> from parent segments.</li>
<li><code>title.template</code> has no effect in <code>page.js</code> because a page is always the terminating segment of a route.</li>
</ul>
</li>
</ul>
</blockquote>
<h3 id="description"><code>description</code></h3>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  description: 'The React Framework for the Web',
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="description" content="The React Framework for the Web" /&gt;</code></pre>
<h3 id="other-fields">Other fields</h3>
<p>You can also identify the application, authors, and keywords for a page using <a href="https://html.spec.whatwg.org/multipage/semantics.html#standard-metadata-names">document metadata</a>:</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  generator: 'Next.js',
  applicationName: 'Next.js',
  referrer: 'origin-when-cross-origin',
  keywords: ['Next.js', 'React', 'JavaScript'],
  authors: [{ name: 'Seb' }, { name: 'Josh', url: 'https://nextjs.org' }],
  creator: 'Jiachi Liu',
  publisher: 'Sebastian Markbåge',
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="application-name" content="Next.js" /&gt;
&lt;meta name="author" content="Seb" /&gt;
&lt;link rel="author" href="https://nextjs.org" /&gt;
&lt;meta name="author" content="Josh" /&gt;
&lt;meta name="generator" content="Next.js" /&gt;
&lt;meta name="keywords" content="Next.js,React,JavaScript" /&gt;
&lt;meta name="referrer" content="origin-when-cross-origin" /&gt;
&lt;meta name="creator" content="Jiachi Liu" /&gt;
&lt;meta name="publisher" content="Sebastian Markbåge" /&gt;</code></pre>
<table>
<thead>
<tr>
<th>Field</th>
<th>Accepted input</th>
</tr>
</thead>
<tbody><tr>
<td><code>applicationName</code>, <code>generator</code>, <code>creator</code>, <code>publisher</code></td>
<td><code>string</code></td>
</tr>
<tr>
<td><code>authors</code></td>
<td><code>{ name?: string, url?: string | URL }</code> or an array of these objects</td>
</tr>
<tr>
<td><code>keywords</code></td>
<td><code>string</code> or <code>string[]</code>; arrays are joined with commas</td>
</tr>
<tr>
<td><code>referrer</code></td>
<td>A supported <a href="https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/meta/name/referrer">referrer policy</a></td>
</tr>
</tbody></table>
<p><code>referrer</code> accepts <code>'no-referrer'</code>, <code>'origin'</code>, <code>'no-referrer-when-downgrade'</code>, <code>'origin-when-cross-origin'</code>, <code>'same-origin'</code>, <code>'strict-origin'</code>, or <code>'strict-origin-when-cross-origin'</code>.</p>
<h3 id="metadatabase"><code>metadataBase</code></h3>
<p><code>metadataBase</code> accepts an absolute URL string or a <code>URL</code> instance. It sets a base URL prefix for <code>metadata</code> fields that require a fully qualified URL.</p>
<ul>
<li><code>metadataBase</code> allows URL-based <code>metadata</code> fields defined in the <strong>current route segment and below</strong> to use a <strong>relative path</strong> instead of an otherwise required absolute URL.</li>
<li>The field's relative path will be composed with <code>metadataBase</code> to form a fully qualified URL.</li>
</ul>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  metadataBase: new URL('https://acme.com'),
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en-US',
      'de-DE': '/de-DE',
    },
  },
  openGraph: {
    images: '/og-image.png',
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="canonical" href="https://acme.com" /&gt;
&lt;link rel="alternate" hreflang="en-US" href="https://acme.com/en-US" /&gt;
&lt;link rel="alternate" hreflang="de-DE" href="https://acme.com/de-DE" /&gt;
&lt;meta property="og:image" content="https://acme.com/og-image.png" /&gt;</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><code>metadataBase</code> is typically set in root <code>app/layout.js</code> to apply to URL-based <code>metadata</code> fields across all routes.</li>
<li>When <code>generateMetadata</code> uses <code>'use cache'</code>, its return value must be serializable. <code>URL</code> instances are not supported by Cache Functions, so values such as <code>metadataBase</code> should be returned as strings (for example, <code>url.toString()</code>). See <a href="#/docs/app/api-reference/directives/use-cache#serialization"><code>use cache</code> serialization requirements</a>.</li>
<li><code>metadataBase</code> can contain a subdomain e.g. <code>https://app.acme.com</code> or base path e.g. <code>https://acme.com/start/from/here</code></li>
<li>If a <code>metadata</code> field provides an absolute URL, <code>metadataBase</code> will be ignored.</li>
<li>Set <code>metadataBase</code> explicitly when using relative URLs. Without it, social images use a fallback origin and can produce a warning; other URL fields can remain relative.</li>
<li>Next.js will normalize duplicate slashes between <code>metadataBase</code> (e.g. <code>https://acme.com/</code>) and a relative field (e.g. <code>/path</code>) to a single slash (e.g. <code>https://acme.com/path</code>)</li>
</ul>
</blockquote>
<h4 id="url-composition">URL Composition</h4>
<p>URL composition favors developer intent over default directory traversal semantics.</p>
<ul>
<li>Trailing slashes between <code>metadataBase</code> and <code>metadata</code> fields are normalized.</li>
<li>An "absolute" path in a <code>metadata</code> field (that typically would replace the whole URL path) is treated as a "relative" path (starting from the end of <code>metadataBase</code>).</li>
</ul>
<p>For example, given the following <code>metadataBase</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://acme.com'),
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export const metadata = {
  metadataBase: new URL('https://acme.com'),
}</code></pre>
<p>Any <code>metadata</code> fields that inherit the above <code>metadataBase</code> and set their own value will be resolved as follows:</p>
<table>
<thead>
<tr>
<th><code>metadata</code> field</th>
<th>Resolved URL</th>
</tr>
</thead>
<tbody><tr>
<td><code>/</code></td>
<td><code>https://acme.com</code></td>
</tr>
<tr>
<td><code>./</code></td>
<td><code>https://acme.com</code></td>
</tr>
<tr>
<td><code>payments</code></td>
<td><code>https://acme.com/payments</code></td>
</tr>
<tr>
<td><code>/payments</code></td>
<td><code>https://acme.com/payments</code></td>
</tr>
<tr>
<td><code>./payments</code></td>
<td><code>https://acme.com/payments</code></td>
</tr>
<tr>
<td><code>../payments</code></td>
<td><code>https://acme.com/payments</code></td>
</tr>
<tr>
<td><code>https://beta.acme.com/payments</code></td>
<td><code>https://beta.acme.com/payments</code></td>
</tr>
</tbody></table>
<h3 id="formatdetection"><code>formatDetection</code></h3>
<p><code>formatDetection</code> accepts boolean <code>telephone</code>, <code>date</code>, <code>address</code>, <code>email</code>, and <code>url</code> fields. Set a field to <code>false</code> to add its <code>key=no</code> directive; <code>true</code> and omitted fields add no directive. See Apple's <a href="https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariHTMLRef/Articles/MetaTags.html">format-detection reference</a> for telephone detection behavior.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="format-detection" content="telephone=no, address=no, email=no" /&gt;</code></pre>
<h3 id="opengraph"><code>openGraph</code></h3>
<p><code>openGraph</code> configures <a href="https://ogp.me/">Open Graph metadata</a> for a page. Image URLs can be absolute, or relative when <a href="#/docs/app/api-reference/functions/generate-metadata#metadatabase"><code>metadataBase</code></a> is set. Use absolute URLs for audio and video.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  openGraph: {
    title: 'Next.js',
    description: 'The React Framework for the Web',
    url: 'https://nextjs.org',
    type: 'website',
    images: [{ url: 'https://nextjs.org/og.png', width: 800, height: 600 }],
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="og:title" content="Next.js" /&gt;
&lt;meta property="og:description" content="The React Framework for the Web" /&gt;
&lt;meta property="og:url" content="https://nextjs.org" /&gt;
&lt;meta property="og:type" content="website" /&gt;
&lt;meta property="og:image" content="https://nextjs.org/og.png" /&gt;
&lt;meta property="og:image:width" content="800" /&gt;
&lt;meta property="og:image:height" content="600" /&gt;</code></pre>
<h4 id="open-graph-fields">Open Graph fields</h4>
<p>All Open Graph types accept these fields. See the <a href="https://ogp.me/#metadata">Open Graph protocol</a> for property meanings and requirements.</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Accepted input</th>
</tr>
</thead>
<tbody><tr>
<td><code>title</code></td>
<td><code>string</code> or a <a href="#/docs/app/api-reference/functions/generate-metadata#title">title object</a></td>
</tr>
<tr>
<td><code>description</code>, <code>siteName</code>, <code>locale</code>, <code>countryName</code></td>
<td><code>string</code></td>
</tr>
<tr>
<td><code>url</code></td>
<td><code>string</code> or <code>URL</code></td>
</tr>
<tr>
<td><code>alternateLocale</code>, <code>emails</code>, <code>phoneNumbers</code>, <code>faxNumbers</code></td>
<td><code>string</code> or <code>string[]</code></td>
</tr>
<tr>
<td><code>determiner</code></td>
<td><code>'a'</code>, <code>'an'</code>, <code>'the'</code>, <code>'auto'</code>, or <code>''</code> (omits the tag)</td>
</tr>
<tr>
<td><code>ttl</code></td>
<td><code>number</code></td>
</tr>
<tr>
<td><code>images</code>, <code>audio</code>, <code>videos</code></td>
<td>URL string, <code>URL</code>, media descriptor, or an array of these values</td>
</tr>
</tbody></table>
<h4 id="open-graph-media-descriptors">Open Graph media descriptors</h4>
<p>Media descriptors accept a required <code>url</code> and optional <a href="https://ogp.me/#structured">structured properties</a>:</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Type</th>
<th>Applies to</th>
</tr>
</thead>
<tbody><tr>
<td><code>url</code>, <code>secureUrl</code></td>
<td><code>string</code> or <code>URL</code></td>
<td>Images, audio, video</td>
</tr>
<tr>
<td><code>type</code></td>
<td><code>string</code></td>
<td>Images, audio, video</td>
</tr>
<tr>
<td><code>width</code>, <code>height</code></td>
<td><code>string</code> or <code>number</code></td>
<td>Images, video</td>
</tr>
<tr>
<td><code>alt</code></td>
<td><code>string</code></td>
<td>Images</td>
</tr>
</tbody></table>
<p>Relative image URLs are resolved with <a href="#/docs/app/api-reference/functions/generate-metadata#metadatabase"><code>metadataBase</code></a>. Use absolute URLs for audio and video.</p>
<h4 id="open-graph-types">Open Graph types</h4>
<p>Set <code>type</code> to add fields for an <a href="https://ogp.me/#types">Open Graph object type</a>. For example:</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  openGraph: {
    type: 'article',
    publishedTime: '2026-01-01T00:00:00.000Z',
    authors: ['https://example.com/authors/ada'],
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="og:type" content="article" /&gt;
&lt;meta property="article:published_time" content="2026-01-01T00:00:00.000Z" /&gt;
&lt;meta property="article:author" content="https://example.com/authors/ada" /&gt;</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Use the <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#image-files-jpg-png-gif">file-based Metadata API</a> to generate Open Graph image metadata from image files.</p>
</blockquote>
<p>The following table lists the fields Next.js supports for each <code>type</code>. All types also accept the <a href="#/docs/app/api-reference/functions/generate-metadata#open-graph-fields">common Open Graph fields</a>.</p>
<table>
<thead>
<tr>
<th><code>type</code></th>
<th>Additional fields</th>
</tr>
</thead>
<tbody><tr>
<td><code>'website'</code></td>
<td>None</td>
</tr>
<tr>
<td><code>'article'</code></td>
<td><code>publishedTime</code>, <code>modifiedTime</code>, <code>expirationTime</code>, <code>authors</code>, <code>section</code>, <code>tags</code></td>
</tr>
<tr>
<td><code>'book'</code></td>
<td><code>isbn</code>, <code>releaseDate</code>, <code>authors</code>, <code>tags</code></td>
</tr>
<tr>
<td><code>'profile'</code></td>
<td><code>firstName</code>, <code>lastName</code>, <code>username</code>, <code>gender</code></td>
</tr>
<tr>
<td><code>'music.song'</code></td>
<td><code>duration</code>, <code>albums</code>, <code>musicians</code></td>
</tr>
<tr>
<td><code>'music.album'</code></td>
<td><code>songs</code>, <code>musicians</code>, <code>releaseDate</code></td>
</tr>
<tr>
<td><code>'music.playlist'</code></td>
<td><code>songs</code>, <code>creators</code></td>
</tr>
<tr>
<td><code>'music.radio_station'</code></td>
<td><code>creators</code></td>
</tr>
<tr>
<td><code>'video.movie'</code></td>
<td><code>actors</code>, <code>directors</code>, <code>writers</code>, <code>duration</code>, <code>releaseDate</code>, <code>tags</code></td>
</tr>
<tr>
<td><code>'video.episode'</code></td>
<td><code>actors</code>, <code>directors</code>, <code>writers</code>, <code>duration</code>, <code>releaseDate</code>, <code>tags</code>, <code>series</code></td>
</tr>
<tr>
<td><code>'video.tv_show'</code></td>
<td>None</td>
</tr>
<tr>
<td><code>'video.other'</code></td>
<td>None</td>
</tr>
</tbody></table>
<table>
<thead>
<tr>
<th>Type-specific field</th>
<th>Accepted input</th>
</tr>
</thead>
<tbody><tr>
<td><code>publishedTime</code>, <code>modifiedTime</code>, <code>expirationTime</code>, <code>releaseDate</code></td>
<td>Date/time string</td>
</tr>
<tr>
<td><code>isbn</code>, <code>section</code>, <code>firstName</code>, <code>lastName</code>, <code>username</code>, <code>gender</code></td>
<td><code>string</code></td>
</tr>
<tr>
<td><code>duration</code></td>
<td><code>number</code></td>
</tr>
<tr>
<td><code>tags</code></td>
<td><code>string</code> or <code>string[]</code></td>
</tr>
<tr>
<td><code>authors</code>, <code>musicians</code>, <code>creators</code>, <code>directors</code>, <code>writers</code></td>
<td><code>string</code>, <code>URL</code>, or an array of either</td>
</tr>
<tr>
<td><code>series</code></td>
<td><code>string</code> or <code>URL</code></td>
</tr>
<tr>
<td><code>albums</code>, <code>songs</code></td>
<td><code>string</code>, <code>URL</code>, <code>{ url: string | URL, disc?: number, track?: number }</code>, or an array of these values</td>
</tr>
<tr>
<td><code>actors</code></td>
<td><code>string</code>, <code>URL</code>, <code>{ url: string | URL, role?: string }</code>, or an array of these values</td>
</tr>
</tbody></table>
<p>Next.js maps camel-cased field names to protocol properties, such as <code>modifiedTime</code> to <code>article:modified_time</code>.</p>
<h3 id="robots"><code>robots</code></h3>
<p><code>robots</code> sets crawler directives for the page. Use <code>googleBot</code> to provide separate directives for Googlebot:</p>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="robots" content="index, follow" /&gt;
&lt;meta
  name="googlebot"
  content="index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1"
/&gt;</code></pre>
<h4 id="robots-fields">Robots fields</h4>
<p>Both <code>robots</code> and <code>googleBot</code> accept a directive string or an object. Their object fields are listed below. Only the <code>robots</code> object accepts a <code>googleBot</code> field.</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Accepted input</th>
</tr>
</thead>
<tbody><tr>
<td><code>index</code>, <code>follow</code></td>
<td><code>boolean</code></td>
</tr>
<tr>
<td><code>noarchive</code>, <code>nosnippet</code>, <code>noimageindex</code>, <code>nocache</code>, <code>notranslate</code>, <code>indexifembedded</code>, <code>nositelinkssearchbox</code></td>
<td><code>boolean</code></td>
</tr>
<tr>
<td><code>unavailable_after</code></td>
<td><code>string</code></td>
</tr>
<tr>
<td><code>'max-video-preview'</code></td>
<td><code>number</code> or <code>string</code></td>
</tr>
<tr>
<td><code>'max-image-preview'</code></td>
<td><code>'none'</code>, <code>'standard'</code>, or <code>'large'</code></td>
</tr>
<tr>
<td><code>'max-snippet'</code></td>
<td><code>number</code></td>
</tr>
<tr>
<td><code>googleBot</code></td>
<td><code>string</code> or a crawler directive object</td>
</tr>
</tbody></table>
<p>For <code>index</code> and <code>follow</code>, <code>false</code> emits <code>noindex</code> and <code>nofollow</code>. Other boolean fields emit their directive only when <code>true</code>. The deprecated object keys <code>noindex</code> and <code>nofollow</code> are not accepted boolean options.</p>
<p>See Google's <a href="https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag">robots meta tag reference</a> for directive meanings and Googlebot support. Next.js emits the configured tags; each crawler determines which directives it honors.</p>
<h3 id="icons"><code>icons</code></h3>
<p><code>icons</code> adds icon links, grouped by category:</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  icons: {
    icon: [
      { url: '/icon.png' },
      { url: '/icon-dark.png', media: '(prefers-color-scheme: dark)' },
    ],
    shortcut: '/shortcut-icon.png',
    apple: '/apple-icon.png',
    other: { rel: 'mask-icon', url: '/mask-icon.svg', color: '#000000' },
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="shortcut icon" href="/shortcut-icon.png" /&gt;
&lt;link rel="icon" href="/icon.png" /&gt;
&lt;link rel="icon" href="/icon-dark.png" media="(prefers-color-scheme: dark)" /&gt;
&lt;link rel="apple-touch-icon" href="/apple-icon.png" /&gt;
&lt;link rel="mask-icon" href="/mask-icon.svg" color="#000000" /&gt;</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Use the <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#image-files-ico-jpg-png">file-based Metadata API</a> to generate icon metadata from image files.</p>
</blockquote>
<h4 id="icon-categories-and-descriptors">Icon categories and descriptors</h4>
<p><code>icons</code> accepts a URL string, <code>URL</code> instance, array of URLs/descriptors, or category object. Each category accepts a single item or an array; <code>other</code> accepts descriptors only.</p>
<table>
<thead>
<tr>
<th>Category</th>
<th>Default <code>rel</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>icon</code></td>
<td><code>icon</code></td>
</tr>
<tr>
<td><code>shortcut</code></td>
<td><code>shortcut icon</code></td>
</tr>
<tr>
<td><code>apple</code></td>
<td><code>apple-touch-icon</code></td>
</tr>
<tr>
<td><code>other</code></td>
<td><code>icon</code></td>
</tr>
</tbody></table>
<p>Only a descriptor's <code>url</code> is required. An explicit <code>rel</code> overrides the category default. See the <a href="https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/link#attributes"><code>&lt;link&gt;</code> reference</a> for attribute meanings.</p>
<table>
<thead>
<tr>
<th>Descriptor field</th>
<th>Type</th>
</tr>
</thead>
<tbody><tr>
<td><code>url</code></td>
<td><code>string</code> or <code>URL</code></td>
</tr>
<tr>
<td><code>type</code>, <code>sizes</code>, <code>color</code>, <code>rel</code>, <code>media</code></td>
<td><code>string</code></td>
</tr>
<tr>
<td><code>fetchPriority</code></td>
<td><code>'high'</code>, <code>'low'</code>, or <code>'auto'</code></td>
</tr>
</tbody></table>
<h3 id="themecolor"><code>themeColor</code></h3>
<blockquote>
<p><strong>Deprecated:</strong></p>
<p>The <code>themeColor</code> option in <code>metadata</code> is deprecated as of Next.js 14. Please use the <a href="#/docs/app/api-reference/functions/generate-viewport"><code>viewport</code> configuration</a> instead.</p>
</blockquote>
<h3 id="colorscheme"><code>colorScheme</code></h3>
<blockquote>
<p><strong>Deprecated:</strong></p>
<p>The <code>colorScheme</code> option in <code>metadata</code> is deprecated as of Next.js 14. Please use the <a href="#/docs/app/api-reference/functions/generate-viewport"><code>viewport</code> configuration</a> instead.</p>
</blockquote>
<h3 id="manifest"><code>manifest</code></h3>
<p><code>manifest</code> links to a <a href="https://developer.mozilla.org/docs/Web/Manifest">web app manifest</a>. It accepts a URL string or a <code>URL</code> instance.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  manifest: 'https://nextjs.org/manifest.json',
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="manifest" href="https://nextjs.org/manifest.json" /&gt;</code></pre>
<h3 id="twitter"><code>twitter</code></h3>
<p><code>twitter</code> configures Twitter Card metadata. Image URLs can be absolute, or relative when <a href="#/docs/app/api-reference/functions/generate-metadata#metadatabase"><code>metadataBase</code></a> is set.</p>
<p>Set <code>card</code> to choose the card type. For example, use <code>'summary_large_image'</code> for a card with a large image:</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  twitter: {
    card: 'summary_large_image',
    title: 'Next.js',
    description: 'The React Framework for the Web',
    siteId: '1467726470533754880',
    creator: '@nextjs',
    creatorId: '1467726470533754880',
    images: ['https://nextjs.org/og.png'],
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="twitter:card" content="summary_large_image" /&gt;
&lt;meta name="twitter:site:id" content="1467726470533754880" /&gt;
&lt;meta name="twitter:creator" content="@nextjs" /&gt;
&lt;meta name="twitter:creator:id" content="1467726470533754880" /&gt;
&lt;meta name="twitter:title" content="Next.js" /&gt;
&lt;meta name="twitter:description" content="The React Framework for the Web" /&gt;
&lt;meta name="twitter:image" content="https://nextjs.org/og.png" /&gt;</code></pre>
<h4 id="twitter-fields">Twitter fields</h4>
<p>All card types accept these fields:</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Accepted input</th>
</tr>
</thead>
<tbody><tr>
<td><code>card</code></td>
<td><code>'summary'</code>, <code>'summary_large_image'</code>, <code>'player'</code>, or <code>'app'</code></td>
</tr>
<tr>
<td><code>site</code>, <code>siteId</code>, <code>creator</code>, <code>creatorId</code>, <code>description</code></td>
<td><code>string</code></td>
</tr>
<tr>
<td><code>title</code></td>
<td><code>string</code> or a <a href="#/docs/app/api-reference/functions/generate-metadata#title">title object</a></td>
</tr>
<tr>
<td><code>images</code></td>
<td>URL string, <code>URL</code>, <a href="#/docs/app/api-reference/functions/generate-metadata#twitter-image-descriptors">image descriptor</a>, or an array of these values</td>
</tr>
</tbody></table>
<p>If <code>card</code> is omitted, the resolver uses <code>'summary_large_image'</code> when the supplied <code>images</code> resolve to a non-empty list, or <code>'summary'</code> otherwise. Set <code>card</code> explicitly when you need a specific card type.</p>
<p>When <code>openGraph</code> is configured, its title, description, and images can populate missing Twitter fields. When an <code>openGraph</code> or <code>twitter</code> object is configured, missing social titles and descriptions can also inherit the document's <code>title</code> and <code>description</code>.</p>
<h4 id="player-cards">Player cards</h4>
<p>For <code>card: 'player'</code>, provide the media player URL, stream URL, and dimensions in <code>players</code>. Use an array of these objects for multiple players:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx | app/page.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  twitter: {
    card: 'player',
    players: {
      playerUrl: 'https://example.com/player',
      streamUrl: 'https://example.com/video.mp4',
      width: 1280,
      height: 720,
    },
  },
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.jsx | app/page.jsx"'><code>export const metadata = {
  twitter: {
    card: 'player',
    players: {
      playerUrl: 'https://example.com/player',
      streamUrl: 'https://example.com/video.mp4',
      width: 1280,
      height: 720,
    },
  },
}</code></pre>
<p>All four player fields are required. <code>playerUrl</code> and <code>streamUrl</code> accept absolute URL strings or <code>URL</code> instances; <code>width</code> and <code>height</code> are numbers.</p>
<h4 id="app-cards">App cards</h4>
<p>For <code>card: 'app'</code>, provide an <code>app</code> object. The <code>id</code> and <code>url</code> maps accept optional <code>iphone</code>, <code>ipad</code>, and <code>googleplay</code> keys:</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  twitter: {
    card: 'app',
    app: {
      name: 'Example App',
      id: {
        iphone: '123456789',
        ipad: '123456789',
        googleplay: 'com.example.app',
      },
      url: { iphone: 'https://example.com/app' },
    },
  },
}</code></pre>
<table>
<thead>
<tr>
<th>Field</th>
<th>Accepted input</th>
</tr>
</thead>
<tbody><tr>
<td><code>id</code></td>
<td>Required map. iPhone/iPad IDs accept strings or numbers; Google Play IDs accept strings.</td>
</tr>
<tr>
<td><code>url</code></td>
<td>Optional map of absolute URL strings or <code>URL</code> instances</td>
</tr>
<tr>
<td><code>name</code></td>
<td>Optional <code>string</code>, shared by all platforms</td>
</tr>
</tbody></table>
<h4 id="twitter-image-descriptors">Twitter image descriptors</h4>
<p>Twitter image descriptors use the same fields as <a href="#/docs/app/api-reference/functions/generate-metadata#open-graph-media-descriptors">Open Graph image descriptors</a>: required <code>url</code> and optional <code>alt</code>, <code>secureUrl</code>, <code>type</code>, <code>width</code>, and <code>height</code>.</p>
<h3 id="viewport"><code>viewport</code></h3>
<blockquote>
<p><strong>Deprecated:</strong></p>
<p>The <code>viewport</code> option in <code>metadata</code> is deprecated as of Next.js 14. Please use the <a href="#/docs/app/api-reference/functions/generate-viewport"><code>viewport</code> configuration</a> instead.</p>
</blockquote>
<h3 id="verification"><code>verification</code></h3>
<p><code>verification</code> supports <code>google</code>, <code>yahoo</code>, <code>yandex</code>, and <code>me</code>. Each accepts a string, a number, or an array of strings/numbers. Use <code>other</code> to map additional meta names to the same value forms.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  verification: {
    google: 'google',
    yandex: 'yandex',
    yahoo: 'yahoo',
    me: ['my-email', 'my-link'],
    other: {
      'custom-verification': 'custom-token',
    },
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="google-site-verification" content="google" /&gt;
&lt;meta name="y_key" content="yahoo" /&gt;
&lt;meta name="yandex-verification" content="yandex" /&gt;
&lt;meta name="me" content="my-email" /&gt;
&lt;meta name="me" content="my-link" /&gt;
&lt;meta name="custom-verification" content="custom-token" /&gt;</code></pre>
<h3 id="applewebapp"><code>appleWebApp</code></h3>
<p><code>appleWebApp</code> configures web app metadata such as the title, startup images, and status bar style. See Apple's <a href="https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariHTMLRef/Articles/MetaTags.html">Safari metadata reference</a> for platform-specific behavior:</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  appleWebApp: {
    title: 'Apple Web App',
    statusBarStyle: 'black-translucent',
    startupImage: [
      '/assets/startup/apple-touch-startup-image-768x1004.png',
      {
        url: '/assets/startup/apple-touch-startup-image-1536x2008.png',
        media: '(device-width: 768px) and (device-height: 1024px)',
      },
    ],
  },
}</code></pre>
<p><code>appleWebApp</code> accepts <code>true</code>, <code>false</code>, or an object. <code>true</code> enables web app capability; <code>false</code> omits the Apple web app metadata. The object fields are:</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Type</th>
<th>Default</th>
</tr>
</thead>
<tbody><tr>
<td><code>capable</code></td>
<td><code>boolean</code></td>
<td><code>true</code> when an object is supplied</td>
</tr>
<tr>
<td><code>title</code></td>
<td><code>string</code></td>
<td>None</td>
</tr>
<tr>
<td><code>startupImage</code></td>
<td>URL string, <code>{ url: string, media?: string }</code>, or an array of either</td>
<td>None</td>
</tr>
<tr>
<td><code>statusBarStyle</code></td>
<td><code>'default'</code>, <code>'black'</code>, or <code>'black-translucent'</code></td>
<td><code>'default'</code></td>
</tr>
</tbody></table>
<h3 id="itunes"><code>itunes</code></h3>
<p>Use <code>itunes</code> to configure an <code>apple-itunes-app</code> <a href="https://developer.apple.com/documentation/webkit/promoting-apps-with-smart-app-banners">Smart App Banner</a>:</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  itunes: {
    appId: 'myAppStoreID',
    appArgument: 'myAppArgument',
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta
  name="apple-itunes-app"
  content="app-id=myAppStoreID, app-argument=myAppArgument"
/&gt;</code></pre>
<p><code>appId</code> is a required string. The optional <code>appArgument</code> string is resolved using <a href="#/docs/app/api-reference/functions/generate-metadata#metadatabase"><code>metadataBase</code></a> and the current route.</p>
<h3 id="alternates"><code>alternates</code></h3>
<p><code>alternates</code> adds links for the canonical URL and other versions of the page, such as translations and an RSS feed:</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  alternates: {
    canonical: { url: 'https://nextjs.org', title: 'Next.js' },
    languages: {
      'en-US': 'https://nextjs.org/en-US',
      'de-DE': 'https://nextjs.org/de-DE',
      'x-default': 'https://nextjs.org',
    },
    media: {
      'only screen and (max-width: 600px)': 'https://nextjs.org/mobile',
    },
    types: {
      'application/rss+xml': [
        { url: 'https://nextjs.org/rss', title: 'RSS feed' },
      ],
    },
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="canonical" href="https://nextjs.org" title="Next.js" /&gt;
&lt;link rel="alternate" hreflang="en-US" href="https://nextjs.org/en-US" /&gt;
&lt;link rel="alternate" hreflang="de-DE" href="https://nextjs.org/de-DE" /&gt;
&lt;link rel="alternate" hreflang="x-default" href="https://nextjs.org" /&gt;
&lt;link
  rel="alternate"
  media="only screen and (max-width: 600px)"
  href="https://nextjs.org/mobile"
/&gt;
&lt;link
  rel="alternate"
  type="application/rss+xml"
  href="https://nextjs.org/rss"
  title="RSS feed"
/&gt;</code></pre>
<table>
<thead>
<tr>
<th>Field</th>
<th>Accepted input</th>
</tr>
</thead>
<tbody><tr>
<td><code>canonical</code></td>
<td>URL string, <code>URL</code>, or <code>{ url: string | URL, title?: string }</code></td>
</tr>
<tr>
<td><code>languages</code></td>
<td>Map of language codes (including <code>'x-default'</code>) to a URL string, <code>URL</code>, or descriptor array</td>
</tr>
<tr>
<td><code>media</code></td>
<td>Map of media queries to a URL string, <code>URL</code>, or descriptor array</td>
</tr>
<tr>
<td><code>types</code></td>
<td>Map of content types to a URL string, <code>URL</code>, or descriptor array</td>
</tr>
</tbody></table>
<p>Descriptors in the maps use <code>{ url: string | URL, title?: string }</code>. An optional descriptor <code>title</code> adds a <code>title</code> attribute to the link. Use arrays to provide multiple links for the same map key.</p>
<h3 id="applinks"><code>appLinks</code></h3>
<p><code>appLinks</code> describes native app destinations for the page. Configure the platforms your app supports:</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  appLinks: {
    ios: {
      url: 'https://nextjs.org/ios',
      app_store_id: 'app_store_id',
    },
    android: {
      package: 'com.example.android/package',
      app_name: 'app_name_android',
    },
    web: {
      url: 'https://nextjs.org/web',
      should_fallback: true,
    },
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="al:ios:url" content="https://nextjs.org/ios" /&gt;
&lt;meta property="al:ios:app_store_id" content="app_store_id" /&gt;
&lt;meta property="al:android:package" content="com.example.android/package" /&gt;
&lt;meta property="al:android:app_name" content="app_name_android" /&gt;
&lt;meta property="al:web:url" content="https://nextjs.org/web" /&gt;
&lt;meta property="al:web:should_fallback" content="true" /&gt;</code></pre>
<p>Each platform accepts one descriptor or an array of descriptors. Descriptor fields are:</p>
<table>
<thead>
<tr>
<th>Platform</th>
<th>Required fields</th>
<th>Optional fields</th>
</tr>
</thead>
<tbody><tr>
<td><code>ios</code>, <code>iphone</code>, <code>ipad</code></td>
<td><code>url</code> (<code>string</code> or <code>URL</code>)</td>
<td><code>app_store_id</code> (<code>string</code> or <code>number</code>), <code>app_name</code> (<code>string</code>)</td>
</tr>
<tr>
<td><code>android</code></td>
<td><code>package</code> (<code>string</code>)</td>
<td><code>url</code> (<code>string</code> or <code>URL</code>), <code>class</code> (<code>string</code>), <code>app_name</code> (<code>string</code>)</td>
</tr>
<tr>
<td><code>windows_phone</code>, <code>windows</code>, <code>windows_universal</code></td>
<td><code>url</code> (<code>string</code> or <code>URL</code>)</td>
<td><code>app_id</code> (<code>string</code>), <code>app_name</code> (<code>string</code>)</td>
</tr>
<tr>
<td><code>web</code></td>
<td><code>url</code> (<code>string</code> or <code>URL</code>)</td>
<td><code>should_fallback</code> (<code>boolean</code>)</td>
</tr>
</tbody></table>
<p>Each field emits <code>al:&lt;platform&gt;:&lt;field&gt;</code>, such as <code>al:iphone:app_name</code> or <code>al:windows:app_id</code>.</p>
<h3 id="archives"><code>archives</code></h3>
<p><code>archives</code> links to a collection of records, documents, or other materials of historical interest (<a href="https://www.w3.org/TR/2011/WD-html5-20110113/links.html#rel-archives">source</a>). It accepts a string or an array of strings.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  archives: ['https://nextjs.org/13'],
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="archives" href="https://nextjs.org/13" /&gt;</code></pre>
<h3 id="assets"><code>assets</code></h3>
<p><code>assets</code> accepts a string or an array of strings.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  assets: ['https://nextjs.org/assets'],
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="assets" href="https://nextjs.org/assets" /&gt;</code></pre>
<h3 id="bookmarks"><code>bookmarks</code></h3>
<p><code>bookmarks</code> accepts a string or an array of strings.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  bookmarks: ['https://nextjs.org/13'],
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="bookmarks" href="https://nextjs.org/13" /&gt;</code></pre>
<h3 id="pagination"><code>pagination</code></h3>
<p><code>pagination</code> links to the previous and next pages in a sequence. Its <code>previous</code> and <code>next</code> fields each accept a string or <code>URL</code> and emit <code>rel="prev"</code> and <code>rel="next"</code> links.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  pagination: {
    previous: 'https://nextjs.org/blog?page=1',
    next: 'https://nextjs.org/blog?page=3',
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="prev" href="https://nextjs.org/blog?page=1" /&gt;
&lt;link rel="next" href="https://nextjs.org/blog?page=3" /&gt;</code></pre>
<h3 id="abstract"><code>abstract</code></h3>
<p><code>abstract</code> accepts a string and emits <code>&lt;meta name="abstract" content="..." /&gt;</code>. Prefer <a href="#/docs/app/api-reference/functions/generate-metadata#description"><code>description</code></a>, which supersedes this field.</p>
<h3 id="classification"><code>classification</code></h3>
<p><code>classification</code> accepts a string and emits <code>&lt;meta name="classification" content="..." /&gt;</code>.</p>
<h3 id="category"><code>category</code></h3>
<p><code>category</code> accepts a string and emits a <code>category</code> meta tag.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  category: 'technology',
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="category" content="technology" /&gt;</code></pre>
<h3 id="facebook"><code>facebook</code></h3>
<p><code>facebook.appId</code> accepts a string; <code>facebook.admins</code> accepts a string or string array. Supply both <code>appId</code> and an array of <code>admins</code> to emit both sets of tags. See the <a href="https://developers.facebook.com/docs/plugins/comments/#moderation-setup-instructions">Facebook reference</a> for platform requirements.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  facebook: {
    appId: '12345678',
    admins: ['12345678', '87654321'],
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="fb:app_id" content="12345678" /&gt;
&lt;meta property="fb:admins" content="12345678" /&gt;
&lt;meta property="fb:admins" content="87654321" /&gt;</code></pre>
<h3 id="pinterest"><code>pinterest</code></h3>
<p>Use <code>pinterest.richPin</code> to enable or disable <a href="https://developers.pinterest.com/docs/web-features/rich-pins-overview/">Pinterest Rich Pins</a>. It accepts a boolean or a string and emits the <code>pinterest-rich-pin</code> meta tag.</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  pinterest: {
    richPin: true,
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="pinterest-rich-pin" content="true" /&gt;</code></pre>
<h3 id="other"><code>other</code></h3>
<p>Use <code>other</code> for custom named meta tags. Values can be strings, numbers, or arrays of either. Arrays emit multiple tags with the same name:</p>
<pre data-lang='jsx title="layout.js | page.js"'><code>export const metadata = {
  other: {
    custom: ['meta1', 'meta2'],
  },
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="custom" content="meta1" /&gt; &lt;meta name="custom" content="meta2" /&gt;</code></pre>
<h2 id="types">Types</h2>
<p>You can add type safety to your metadata by using the <code>Metadata</code> type. If you are using the <a href="#/docs/app/api-reference/config/typescript">built-in TypeScript plugin</a> in your IDE, you do not need to manually add the type, but you can still explicitly add it if you want.</p>
<h3 id="metadata-object"><code>metadata</code> object</h3>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Next.js',
}</code></pre>
<h3 id="generatemetadata-function-1"><code>generateMetadata</code> function</h3>
<h4 id="regular-function">Regular function</h4>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Metadata } from 'next'

export function generateMetadata(): Metadata {
  return {
    title: 'Next.js',
  }
}</code></pre>
<h4 id="async-function">Async function</h4>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Metadata } from 'next'

export async function generateMetadata(): Promise&lt;Metadata&gt; {
  return {
    title: 'Next.js',
  }
}</code></pre>
<h4 id="with-segment-props">With segment props</h4>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Metadata } from 'next'

type Props = {
  params: Promise&lt;{ id: string }&gt;
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}

export function generateMetadata({ params, searchParams }: Props): Metadata {
  return {
    title: 'Next.js',
  }
}

export default function Page({ params, searchParams }: Props) {}</code></pre>
<h4 id="with-parent-metadata">With parent metadata</h4>
<pre data-lang='tsx title="layout.tsx | page.tsx"'><code>import type { Metadata, ResolvingMetadata } from 'next'

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise&lt;Metadata&gt; {
  return {
    title: 'Next.js',
  }
}</code></pre>
<h4 id="javascript-projects">JavaScript Projects</h4>
<p>For JavaScript projects, you can use JSDoc to add type safety.</p>
<pre data-lang='js title="layout.js | page.js"'><code>/** @type {import("next").Metadata} */
export const metadata = {
  title: 'Next.js',
}</code></pre>
<h2 id="unsupported-metadata">Unsupported Metadata</h2>
<p>The legacy top-level keys <code>apple-touch-fullscreen</code> and <code>apple-touch-icon-precomposed</code> are deprecated and do not accept values. Use <code>appleWebApp</code> and <code>icons.apple</code> respectively. An icon descriptor's <code>rel</code> is a separate link attribute.</p>
<p>The following metadata types do not currently have built-in support. However, they can still be rendered in the layout or page itself.</p>
<table>
<thead>
<tr>
<th>Metadata</th>
<th>Recommendation</th>
</tr>
</thead>
<tbody><tr>
<td><code>&lt;meta http-equiv="..."&gt;</code></td>
<td>Use appropriate HTTP Headers via <a href="#/docs/app/api-reference/functions/redirect"><code>redirect()</code></a>, <a href="#/docs/app/api-reference/file-conventions/proxy#nextresponse">Proxy</a>, <a href="#/docs/app/api-reference/config/next-config-js/headers">Security Headers</a></td>
</tr>
<tr>
<td><code>&lt;base&gt;</code></td>
<td>Render the tag in the layout or page itself.</td>
</tr>
<tr>
<td><code>&lt;noscript&gt;</code></td>
<td>Render the tag in the layout or page itself.</td>
</tr>
<tr>
<td><code>&lt;style&gt;</code></td>
<td>Learn more about <a href="#/docs/app/getting-started/css">styling in Next.js</a>.</td>
</tr>
<tr>
<td><code>&lt;script&gt;</code></td>
<td>Learn more about <a href="#/docs/app/guides/scripts">using scripts</a>.</td>
</tr>
<tr>
<td><code>&lt;link rel="stylesheet" /&gt;</code></td>
<td><code>import</code> stylesheets directly in the layout or page itself.</td>
</tr>
<tr>
<td><code>&lt;link rel="preload" /&gt;</code></td>
<td>Use <a href="#/docs/app/api-reference/functions/generate-metadata#link-relpreload">ReactDOM preload method</a></td>
</tr>
<tr>
<td><code>&lt;link rel="preconnect" /&gt;</code></td>
<td>Use <a href="#/docs/app/api-reference/functions/generate-metadata#link-relpreconnect">ReactDOM preconnect method</a></td>
</tr>
<tr>
<td><code>&lt;link rel="dns-prefetch" /&gt;</code></td>
<td>Use <a href="#/docs/app/api-reference/functions/generate-metadata#link-reldns-prefetch">ReactDOM prefetchDNS method</a></td>
</tr>
</tbody></table>
<h2 id="resource-hints">Resource hints</h2>
<p>The <code>&lt;link&gt;</code> element has a number of <code>rel</code> keywords that can be used to hint to the browser that an external resource is likely to be needed. The browser uses this information to apply preloading optimizations depending on the keyword.</p>
<p>While the Metadata API doesn't directly support these hints, you can use new <a href="https://github.com/facebook/react/pull/26237"><code>ReactDOM</code> methods</a> to safely insert them into the <code>&lt;head&gt;</code> of the document.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/preload-resources.tsx"'><code>'use client'

import ReactDOM from 'react-dom'

export function PreloadResources() {
  ReactDOM.preload('...', { as: '...' })
  ReactDOM.preconnect('...', { crossOrigin: '...' })
  ReactDOM.prefetchDNS('...')

  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/preload-resources.js"'><code>'use client'

import ReactDOM from 'react-dom'

export function PreloadResources() {
  ReactDOM.preload('...', { as: '...' })
  ReactDOM.preconnect('...', { crossOrigin: '...' })
  ReactDOM.prefetchDNS('...')

  return '...'
}</code></pre>
<h3 id="link-relpreload"><code>&lt;link rel="preload"&gt;</code></h3>
<p>Start loading a resource early in the page rendering (browser) lifecycle. <a href="https://developer.mozilla.org/docs/Web/HTML/Attributes/rel/preload">MDN Docs</a>.</p>
<pre data-lang="tsx"><code>ReactDOM.preload(href: string, options: { as: string })</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="preload" href="..." as="..." /&gt;</code></pre>
<h3 id="link-relpreconnect"><code>&lt;link rel="preconnect"&gt;</code></h3>
<p>Preemptively initiate a connection to an origin. <a href="https://developer.mozilla.org/docs/Web/HTML/Attributes/rel/preconnect">MDN Docs</a>.</p>
<pre data-lang="tsx"><code>ReactDOM.preconnect(href: string, options?: { crossOrigin?: string })</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="preconnect" href="..." crossorigin /&gt;</code></pre>
<h3 id="link-reldns-prefetch"><code>&lt;link rel="dns-prefetch"&gt;</code></h3>
<p>Attempt to resolve a domain name before resources get requested. <a href="https://developer.mozilla.org/docs/Web/HTML/Attributes/rel/dns-prefetch">MDN Docs</a>.</p>
<pre data-lang="tsx"><code>ReactDOM.prefetchDNS(href: string)</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="dns-prefetch" href="..." /&gt;</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>These methods are currently only supported in Client Components, which are still Server Side Rendered on initial page load.</li>
<li>Next.js in-built features such as <code>next/font</code>, <code>next/image</code> and <code>next/script</code> automatically handle relevant resource hints.</li>
</ul>
</blockquote>
<h2 id="behavior">Behavior</h2>
<h3 id="default-fields">Default Fields</h3>
<p>There are two default <code>meta</code> tags that are always added even if a route doesn't define metadata:</p>
<ul>
<li>The <a href="https://developer.mozilla.org/docs/Web/HTML/Element/meta#attr-charset">meta charset tag</a> sets the character encoding for the website.</li>
<li>The <a href="https://developer.mozilla.org/docs/Web/HTML/Viewport_meta_tag">meta viewport tag</a> sets the viewport width and scale for the website to adjust for different devices.</li>
</ul>
<pre data-lang="html"><code>&lt;meta charset="utf-8" /&gt;
&lt;meta name="viewport" content="width=device-width, initial-scale=1" /&gt;</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You can customize the default viewport meta tag using the <a href="#/docs/app/api-reference/functions/generate-viewport"><code>viewport</code> object or <code>generateViewport</code> function</a>.</p>
</blockquote>
<h3 id="streaming-metadata">Streaming metadata</h3>
<p>Streaming metadata allows Next.js to render and send the initial UI to the browser, without waiting for <code>generateMetadata</code> to complete.</p>
<p>When <code>generateMetadata</code> resolves, the resulting metadata tags are appended to the <code>&lt;body&gt;</code> tag. We have verified that metadata is interpreted correctly by bots that execute JavaScript and inspect the full DOM (e.g. <code>Googlebot</code>).</p>
<p>For <strong>HTML-limited bots</strong> that can’t execute JavaScript (e.g. <code>facebookexternalhit</code>), Next.js waits for <code>generateMetadata</code> before starting the response. The resulting metadata is available in the <code>&lt;head&gt;</code> tag. After <code>generateMetadata</code> resolves, Next.js can start the response and stream the remaining page content.</p>
<p>Next.js automatically detects <strong>HTML-limited bots</strong> by looking at the User Agent header. You can use the <a href="#/docs/app/api-reference/config/next-config-js/htmlLimitedBots"><code>htmlLimitedBots</code></a> option in your Next.js config file to override the default <a href="https://github.com/vercel/next.js/blob/canary/packages/next/src/shared/lib/router/utils/html-bots.ts">User Agent list</a>.</p>
<p>To fully disable streaming metadata:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const config: NextConfig = {
  htmlLimitedBots: /.*/,
}

export default config</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  htmlLimitedBots: /.*/,
}</code></pre>
<p>Streaming metadata improves perceived performance by reducing <a href="https://developer.mozilla.org/docs/Glossary/Time_to_first_byte">TTFB</a> and can help lowering <a href="https://developer.mozilla.org/docs/Glossary/Largest_contentful_paint">LCP</a> time.</p>
<p>Overriding <code>htmlLimitedBots</code> could lead to longer response times. Streaming metadata is an advanced feature, and the default should be sufficient for most cases.</p>
<h3 id="with-cache-components">With Cache Components</h3>
<p>When <a href="#/docs/app/getting-started/caching">Cache Components</a> is enabled, <code>generateMetadata</code> follows the same rules as other components. If metadata accesses runtime data (<code>cookies()</code>, <code>headers()</code>, <code>params</code>, <code>searchParams</code>) or performs uncached data fetching, it defers to request time.</p>
<p>How Next.js handles this depends on the rest of your page:</p>
<ul>
<li><strong>If other parts also defer to request time</strong>: Prerendering generates a static shell, and metadata streams in with other deferred content.</li>
<li><strong>If the page or layout is otherwise fully prerenderable</strong>: Next.js requires an explicit choice: cache the data if possible, or signal that deferred rendering is intentional.</li>
</ul>
<p>Streaming metadata at runtime while the rest of the page is fully prerenderable is not common. To ensure this behavior is intentional, an error is raised indicating which page or layout needs to be handled.</p>
<p>To resolve this, you have two options. If metadata depends on external data but not runtime data, use <code>use cache</code>:</p>
<pre data-lang='tsx highlight={2} title="app/page.tsx"'><code>export async function generateMetadata() {
  'use cache'
  const { title, description } = await db.query('site-metadata')
  return { title, description }
}</code></pre>
<p>If metadata genuinely requires runtime data, add a dynamic marker component to your page:</p>
<pre data-lang='tsx highlight={11-14,19,31} title="app/page.tsx"'><code>import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { connection } from 'next/server'

export async function generateMetadata() {
  const token = (await cookies()).get('token')?.value
  // ... use token to fetch personalized metadata
  return { title: 'Personalized Title' }
}

const Connection = async () =&gt; {
  await connection()
  return null
}

async function DynamicMarker() {
  return (
    &lt;Suspense fallback={null}&gt;
      &lt;Connection /&gt;
    &lt;/Suspense&gt;
  )
}

export default function Page() {
  // DO NOT place await connection() here
  // doing so prevents the article tag content from
  // being included in the static shell
  return (
    &lt;&gt;
      &lt;article&gt;Static content&lt;/article&gt;
      &lt;DynamicMarker /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>The <code>DynamicMarker</code> component renders nothing but tells Next.js the page has intentional dynamic content. Its <a href="#/docs/app/guides/streaming#choosing-a-fallback">empty fallback</a> lets the static content prerender without adding loading UI for the marker.</p>
<p>See <a href="https://nextjs.org/docs/messages/blocking-prerender-metadata-runtime">Next.js encountered runtime data in <code>generateMetadata()</code></a> and <a href="https://nextjs.org/docs/messages/blocking-prerender-metadata-dynamic">Next.js encountered uncached data in <code>generateMetadata()</code></a> for full fix options and trade-offs.</p>
<h3 id="ordering">Ordering</h3>
<p>Metadata is evaluated in order, starting from the root segment down to the segment closest to the final <code>page.js</code> segment. For example:</p>
<ol>
<li><code>app/layout.tsx</code> (Root Layout)</li>
<li><code>app/blog/layout.tsx</code> (Nested Blog Layout)</li>
<li><code>app/blog/[slug]/page.tsx</code> (Blog Page)</li>
</ol>
<h3 id="merging">Merging</h3>
<p>Following the <a href="#/docs/app/api-reference/functions/generate-metadata#ordering">evaluation order</a>, Metadata objects exported from multiple segments in the same route are <strong>shallowly</strong> merged together to form the final metadata output of a route. Duplicate keys are <strong>replaced</strong> based on their ordering.</p>
<p>This means metadata with nested fields such as <a href="#/docs/app/api-reference/functions/generate-metadata#opengraph"><code>openGraph</code></a> and <a href="#/docs/app/api-reference/functions/generate-metadata#robots"><code>robots</code></a> that are defined in an earlier segment are <strong>overwritten</strong> by the last segment to define them.</p>
<p>The <code>other</code> field is an exception: its custom tag names are merged across segments. When two segments provide the same custom tag name, the later value replaces the earlier value for that name.</p>
<h4 id="overwriting-fields">Overwriting fields</h4>
<pre data-lang='jsx title="app/layout.js"'><code>export const metadata = {
  title: 'Acme',
  openGraph: {
    title: 'Acme',
    description: 'Acme is a...',
  },
}</code></pre>
<pre data-lang='jsx title="app/blog/page.js"'><code>export const metadata = {
  title: 'Blog',
  openGraph: {
    title: 'Blog',
  },
}

// Output:
// &lt;title&gt;Blog&lt;/title&gt;
// &lt;meta property="og:title" content="Blog" /&gt;</code></pre>
<p>In the example above:</p>
<ul>
<li><code>title</code> from <code>app/layout.js</code> is <strong>replaced</strong> by <code>title</code> in <code>app/blog/page.js</code>.</li>
<li>All <code>openGraph</code> fields from <code>app/layout.js</code> are <strong>replaced</strong> in <code>app/blog/page.js</code> because <code>app/blog/page.js</code> sets <code>openGraph</code> metadata. Note the absence of <code>openGraph.description</code>.</li>
</ul>
<p>If you'd like to share some nested fields between segments while overwriting others, you can pull them out into a separate variable:</p>
<pre data-lang='jsx title="app/shared-metadata.js"'><code>export const openGraphImage = { images: ['http://...'] }</code></pre>
<pre data-lang='jsx title="app/page.js"'><code>import { openGraphImage } from './shared-metadata'

export const metadata = {
  openGraph: {
    ...openGraphImage,
    title: 'Home',
  },
}</code></pre>
<pre data-lang='jsx title="app/about/page.js"'><code>import { openGraphImage } from '../shared-metadata'

export const metadata = {
  openGraph: {
    ...openGraphImage,
    title: 'About',
  },
}</code></pre>
<p>In the example above, the OG image is shared between <code>app/layout.js</code> and <code>app/about/page.js</code> while the titles are different.</p>
<h4 id="inheriting-fields">Inheriting fields</h4>
<pre data-lang='jsx title="app/layout.js"'><code>export const metadata = {
  title: 'Acme',
  openGraph: {
    title: 'Acme',
    description: 'Acme is a...',
  },
}</code></pre>
<pre data-lang='jsx title="app/about/page.js"'><code>export const metadata = {
  title: 'About',
}

// Output:
// &lt;title&gt;About&lt;/title&gt;
// &lt;meta property="og:title" content="Acme" /&gt;
// &lt;meta property="og:description" content="Acme is a..." /&gt;</code></pre>
<p><strong>Notes</strong></p>
<ul>
<li><code>title</code> from <code>app/layout.js</code> is <strong>replaced</strong> by <code>title</code> in <code>app/about/page.js</code>.</li>
<li>All <code>openGraph</code> fields from <code>app/layout.js</code> are <strong>inherited</strong> in <code>app/about/page.js</code> because <code>app/about/page.js</code> doesn't set <code>openGraph</code> metadata.</li>
</ul>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.2.0</code></td>
<td>Introduced streaming support to <code>generateMetadata</code>.</td>
</tr>
<tr>
<td><code>v14.0.0</code></td>
<td><code>viewport</code>, <code>themeColor</code>, and <code>colorScheme</code> deprecated in favor of the <a href="#/docs/app/api-reference/functions/generate-viewport"><code>viewport</code> configuration</a>.</td>
</tr>
<tr>
<td><code>v13.2.0</code></td>
<td><code>metadata</code> and <code>generateMetadata</code> introduced.</td>
</tr>
</tbody></table>
<h2 id="next-steps">Next Steps</h2>
<p>View all the Metadata API options.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata">Metadata Files</a>: API documentation for the metadata file conventions.</li>
<li><a href="#/docs/app/api-reference/functions/generate-viewport">generateViewport</a>: API Reference for the generateViewport function.</li>
<li><a href="#/docs/app/getting-started/caching">Caching</a>: Learn how to cache data and UI in Next.js</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Learn how to enable the cacheComponents flag in Next.js.</li>
</ul>
`
})
