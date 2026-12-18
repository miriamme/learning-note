registerDocument("/docs/app/getting-started/images", {
  ko: `<p>Next.js <a href="#/docs/app/api-reference/components/image">&lt;Image&gt;</a> 컴포넌트는 HTML <code>&lt;img&gt;</code> 요소를 확장하여 제공 할 수 있습니다.</p>
<ul>
<li>Size 최적화: WebP와 같은 현대 이미지 포맷을 사용하여 각 장치에 대한 정확한 크기의 이미지를 자동으로 제공.</li>
<li>시각 안정성: 이미지가 적재될 때 배치 이동을 자동적으로 방지. <a href="https://web.dev/articles/cls">↗ layout shift</a></li>
<li>Faster 페이지로드 : 기본 브라우저 지연 로딩을 사용하여 시청 포트에 입력 할 때만 이미지 만로드 할 수 있습니다. 옵션 blur-up placeholders.</li>
<li>Asset 융통성: 이미지의 주문화, 심지어 이미지는 원격 서버에 저장.</li>
</ul>
<p><code>&lt;Image&gt;</code>을 사용하기 위해 <code>next/image</code>에서 가져 오기 및 컴포넌트 내에서 렌더링하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Image from 'next/image'

export default function Page() {
  return &lt;Image src="" alt="" /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Image from 'next/image'

export default function Page() {
  return &lt;Image src="" alt="" /&gt;
}</code></pre>
<p><code>src</code> 속성은 로컬 또는 원격 이미지가 될 수 있습니다. <a href="#/docs/app/getting-started/images#local-images">↗ local</a> <a href="#/docs/app/getting-started/images#remote-images">↗ remote</a></p>
<blockquote>
<p>😀 시계</p>
<p><code>next/image</code> → YouTube (9 분)을 사용하는 방법에 대해 자세히 알아보십시오. <a href="https://youtu.be/IU_qq_c_lKA">↗ YouTube (9 minutes)</a></p>
</blockquote>
<h2 id="local-images">로컬 이미지</h2>
<p><a href="#/docs/app/api-reference/file-conventions/public-folder">public</a>라는 폴더에서 이미지와 폰트와 같은 정적 파일을 저장할 수 있습니다. <code>public</code> 내부의 파일은 기본 URL (<code>/</code>)에서 시작하는 코드에 의해 참조 될 수 있습니다.</p>
<p><img alt="Folder structure showing app and public folders" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/public-folder.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Image from 'next/image'

export default function Page() {
  return (
    &lt;Image
      src="/profile.png"
      alt="Picture of the author"
      width={500}
      height={500}
    /&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Image from 'next/image'

export default function Page() {
  return (
    &lt;Image
      src="/profile.png"
      alt="Picture of the author"
      width={500}
      height={500}
    /&gt;
  )
}</code></pre>
<p>이미지가 statically 가져오기되면 Next.js는 자동적으로 인트릭 <a href="#/docs/app/api-reference/components/image#width-and-height">width</a> 및 <a href="#/docs/app/api-reference/components/image#width-and-height">height</a>를 결정합니다. 이 값은 이미지가 로딩되는 동안 이미지 비율을 결정하고 <a href="https://web.dev/articles/cls">Cumulative Layout Shift</a>를 방지하는 데 사용됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Image from 'next/image'
import ProfileImage from './profile.png'

export default function Page() {
  return (
    &lt;Image
      src={ProfileImage}
      alt="Picture of the author"
      // width={500} automatically provided
      // height={500} automatically provided
      // blurDataURL="data:..." automatically provided
      // placeholder="blur" // Optional blur-up while loading
    /&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Image from 'next/image'
import ProfileImage from './profile.png'

export default function Page() {
  return (
    &lt;Image
      src={ProfileImage}
      alt="Picture of the author"
      // width={500} automatically provided
      // height={500} automatically provided
      // blurDataURL="data:..." automatically provided
      // placeholder="blur" // Optional blur-up while loading
    /&gt;
  )
}</code></pre>
<h3 id="images-without-static-imports">정적 가져오기없이 이미지</h3>
<p>이미지에 대한 정적 <code>import</code>을 사용하지 않으면 서버 컴포넌트에서 동적 <code>import()</code>를 사용하여 자동 <code>width</code>, <code>height</code> 및 <code>blurDataURL</code>를 얻을 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import Image from 'next/image'

async function PostImage({
  imageFilename,
  alt,
}: {
  imageFilename: string
  alt: string
}) {
  const { default: image } = await import(
    \`../content/blog/images/\${imageFilename}\`
  )
  // image contains width, height, and blurDataURL
  return &lt;Image src={image} alt={alt} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>import Image from 'next/image'

async function PostImage({ imageFilename, alt }) {
  const { default: image } = await import(
    \`../content/blog/images/\${imageFilename}\`
  )
  // image contains width, height, and blurDataURL
  return &lt;Image src={image} alt={alt} /&gt;
}</code></pre>
<p>의 경로를 설정하면 (예를 들어 <code>@/</code>), 상대 경로 대신 사용할 수 있습니다: <a href="https://www.typescriptlang.org/tsconfig/#paths">↗ path alias</a></p>
<pre data-lang="tsx"><code>const { default: image } = await import(
  \`@/content/blog/images/\${imageFilename}\`
)</code></pre>
<p>경로를 포함해야 정적 접두사 (<code>../content/blog/images/</code>). 가능한 한 모든 파일 일치 이후 사전 설정은 번들. 지정된 디렉터리에 만 파일이 포함되므로 외부 입력이 외부에 도달 할 수 없습니다.</p>
<h2 id="remote-images">먼 이미지</h2>
<p>원격 이미지를 사용하려면 <code>src</code> 속성의 URL 문자열을 제공 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Image from 'next/image'

export default function Page() {
  return (
    &lt;Image
      src="https://s3.amazonaws.com/my-bucket/profile.png"
      alt="Picture of the author"
      width={500}
      height={500}
    /&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Image from 'next/image'

export default function Page() {
  return (
    &lt;Image
      src="https://s3.amazonaws.com/my-bucket/profile.png"
      alt="Picture of the author"
      width={500}
      height={500}
    /&gt;
  )
}</code></pre>
<p>Next.js는 빌드 과정에서 원격 파일에 액세스하지 않기 때문에 <a href="#/docs/app/api-reference/components/image#width-and-height">width</a>, <a href="#/docs/app/api-reference/components/image#width-and-height">height</a> 및 옵션 <a href="#/docs/app/api-reference/components/image#blurdataurl">blurDataURL</a> 버퍼를 수동으로 제공해야 합니다. <code>width</code>과 <code>height</code>는 이미지의 정확한 측면 비율을 삽입하고 이미지 로딩에서 레이아웃 이동을 방지하는 데 사용됩니다. 또는 <code>fill</code> 속성을 사용하여 이미지 <code>fill</code>를 부모 요소의 크기로 만들 수 있습니다. <a href="#/docs/app/api-reference/components/image#fill">↗ fill property</a></p>
<p>원격 서버에서 이미지를 안전하게 허용하려면 <a href="#/docs/app/api-reference/config/next-config-js">next.config.js</a>에서 지원되는 URL 패턴 목록을 정의해야 합니다. 악의적 인 사용을 방지 할 수 있는 것과 같은 특정한 것. 예를 들어, 다음 구성은 특정 AWS S3 버킷에서 이미지를 허용한다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const config: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 's3.amazonaws.com',
        port: '',
        pathname: '/my-bucket/**',
        search: '',
      },
    ],
  },
}

export default config</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 's3.amazonaws.com',
        port: '',
        pathname: '/my-bucket/**',
        search: '',
      },
    ],
  },
}</code></pre>
<h2 id="api-reference">API 레퍼런스</h2>
<p>다음의 전체 기능 설정에 대한 API 참조를 참조하십시오.js Image.</p>
<ul>
<li>이미지 컴포넌트: 내장된 \`next/image\` 컴포넌트를 사용하여 Next.js 애플리케이션에서 이미지를 최적화합니다. <a href="#/docs/app/api-reference/components/image">↗ Image 컴포넌트</a></li>
</ul>
`,
  en: `<p>The Next.js <a href="#/docs/app/api-reference/components/image"><code>&lt;Image&gt;</code></a> component extends the HTML <code>&lt;img&gt;</code> element to provide:</p>
<ul>
<li><strong>Size optimization:</strong> Automatically serving correctly sized images for each device, using modern image formats like WebP.</li>
<li><strong>Visual stability:</strong> Preventing <a href="https://web.dev/articles/cls">layout shift</a> automatically when images are loading.</li>
<li><strong>Faster page loads:</strong> Only loading images when they enter the viewport using native browser lazy loading, with optional blur-up placeholders.</li>
<li><strong>Asset flexibility:</strong> Resizing images on-demand, even images stored on remote servers.</li>
</ul>
<p>To start using <code>&lt;Image&gt;</code>, import it from <code>next/image</code> and render it within your component.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Image from 'next/image'

export default function Page() {
  return &lt;Image src="" alt="" /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Image from 'next/image'

export default function Page() {
  return &lt;Image src="" alt="" /&gt;
}</code></pre>
<p>The <code>src</code> property can be a <a href="#/docs/app/getting-started/images#local-images">local</a> or <a href="#/docs/app/getting-started/images#remote-images">remote</a> image.</p>
<blockquote>
<p><strong>🎥 Watch:</strong></p>
<p>Learn more about how to use <code>next/image</code> → <a href="https://youtu.be/IU_qq_c_lKA">YouTube (9 minutes)</a>.</p>
</blockquote>
<h2 id="local-images">Local images</h2>
<p>You can store static files, like images and fonts, under a folder called <a href="#/docs/app/api-reference/file-conventions/public-folder"><code>public</code></a> in the root directory. Files inside <code>public</code> can then be referenced by your code starting from the base URL (<code>/</code>).</p>
<p><img alt="Folder structure showing app and public folders" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/public-folder.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Image from 'next/image'

export default function Page() {
  return (
    &lt;Image
      src="/profile.png"
      alt="Picture of the author"
      width={500}
      height={500}
    /&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Image from 'next/image'

export default function Page() {
  return (
    &lt;Image
      src="/profile.png"
      alt="Picture of the author"
      width={500}
      height={500}
    /&gt;
  )
}</code></pre>
<p>If the image is statically imported, Next.js will automatically determine the intrinsic <a href="#/docs/app/api-reference/components/image#width-and-height"><code>width</code></a> and <a href="#/docs/app/api-reference/components/image#width-and-height"><code>height</code></a>. These values are used to determine the image ratio and prevent <a href="https://web.dev/articles/cls">Cumulative Layout Shift</a> while your image is loading.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Image from 'next/image'
import ProfileImage from './profile.png'

export default function Page() {
  return (
    &lt;Image
      src={ProfileImage}
      alt="Picture of the author"
      // width={500} automatically provided
      // height={500} automatically provided
      // blurDataURL="data:..." automatically provided
      // placeholder="blur" // Optional blur-up while loading
    /&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Image from 'next/image'
import ProfileImage from './profile.png'

export default function Page() {
  return (
    &lt;Image
      src={ProfileImage}
      alt="Picture of the author"
      // width={500} automatically provided
      // height={500} automatically provided
      // blurDataURL="data:..." automatically provided
      // placeholder="blur" // Optional blur-up while loading
    /&gt;
  )
}</code></pre>
<h3 id="images-without-static-imports">Images without static imports</h3>
<p>If you can't use a static <code>import</code> for your images, you can use a dynamic <code>import()</code> in a Server Component to still get automatic <code>width</code>, <code>height</code>, and <code>blurDataURL</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import Image from 'next/image'

async function PostImage({
  imageFilename,
  alt,
}: {
  imageFilename: string
  alt: string
}) {
  const { default: image } = await import(
    \`../content/blog/images/\${imageFilename}\`
  )
  // image contains width, height, and blurDataURL
  return &lt;Image src={image} alt={alt} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>import Image from 'next/image'

async function PostImage({ imageFilename, alt }) {
  const { default: image } = await import(
    \`../content/blog/images/\${imageFilename}\`
  )
  // image contains width, height, and blurDataURL
  return &lt;Image src={image} alt={alt} /&gt;
}</code></pre>
<p>If you have a <a href="https://www.typescriptlang.org/tsconfig/#paths">path alias</a> configured (e.g. <code>@/</code>), you can use it instead of a relative path:</p>
<pre data-lang="tsx"><code>const { default: image } = await import(
  \`@/content/blog/images/\${imageFilename}\`
)</code></pre>
<p>The path must include a static prefix (like <code>../content/blog/images/</code>). Be as specific as possible, since <strong>all</strong> files matching that prefix are bundled. Only files in your specified directory are included, so external input cannot reach outside of it.</p>
<h2 id="remote-images">Remote images</h2>
<p>To use a remote image, you can provide a URL string for the <code>src</code> property.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Image from 'next/image'

export default function Page() {
  return (
    &lt;Image
      src="https://s3.amazonaws.com/my-bucket/profile.png"
      alt="Picture of the author"
      width={500}
      height={500}
    /&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Image from 'next/image'

export default function Page() {
  return (
    &lt;Image
      src="https://s3.amazonaws.com/my-bucket/profile.png"
      alt="Picture of the author"
      width={500}
      height={500}
    /&gt;
  )
}</code></pre>
<p>Since Next.js does not have access to remote files during the build process, you'll need to provide the <a href="#/docs/app/api-reference/components/image#width-and-height"><code>width</code></a>, <a href="#/docs/app/api-reference/components/image#width-and-height"><code>height</code></a> and optional <a href="#/docs/app/api-reference/components/image#blurdataurl"><code>blurDataURL</code></a> props manually. The <code>width</code> and <code>height</code> are used to infer the correct aspect ratio of image and avoid layout shift from the image loading in. Alternatively, you can use the <a href="#/docs/app/api-reference/components/image#fill"><code>fill</code> property</a> to make the image fill the size of the parent element.</p>
<p>To safely allow images from remote servers, you need to define a list of supported URL patterns in <a href="#/docs/app/api-reference/config/next-config-js"><code>next.config.js</code></a>. Be as specific as possible to prevent malicious usage. For example, the following configuration will only allow images from a specific AWS S3 bucket:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const config: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 's3.amazonaws.com',
        port: '',
        pathname: '/my-bucket/**',
        search: '',
      },
    ],
  },
}

export default config</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 's3.amazonaws.com',
        port: '',
        pathname: '/my-bucket/**',
        search: '',
      },
    ],
  },
}</code></pre>
<h2 id="api-reference">API Reference</h2>
<p>See the API Reference for the full feature set of Next.js Image.</p>
<ul>
<li><a href="#/docs/app/api-reference/components/image">Image Component</a>: Optimize Images in your Next.js Application using the built-in \`next/image\` Component.</li>
</ul>
`
})
