registerDocument("/docs/app/api-reference/file-conventions/metadata/opengraph-image", {
  ko: `<p><code>opengraph-image</code> 및 <code>twitter-image</code> 파일 컨벤션은 경로 세그먼트에 대한 오픈 그래프 및 Twitter 이미지를 설정할 수 있습니다.</p>
<p>사용자는 사이트에 링크 공유할 때 소셜 네트워크 및 메시징 앱에 나타나는 이미지를 설정하는 데 유용합니다.</p>
<p>오픈 그래프와 Twitter 이미지를 설정하는 두 가지 방법이 있습니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#image-files-jpg-png-gif">이미지 파일 (.jpg, .png, .gif)를 사용하여</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#generate-images-using-code-js-ts-tsx">이미지를 생성하기 위해 코드 사용 (.js, .ts, .tsx)</a></li>
</ul>
<h2 id="precedence-with-metadata-exports">메타데이터 내보내기과의 선행</h2>
<p>이 규칙은 정적 이미지 파일과 생성 된 이미지에 적용되며, metadata 주문 뒤에 : <a href="#/docs/app/api-reference/functions/generate-metadata#ordering">↗ metadata ordering</a></p>
<ul>
<li>페이지 메타데이터: 페이지의 명시된 <code>openGraph.images</code> 또는 <code>twitter.images</code>는 메타데이터 객체 또는 생성Metadata 함수에서 해당 <code>opengraph-image</code> 또는 <code>twitter-image</code> 파일을 무시합니다. 이 같은 세그먼트 및 이미지에 파일이 포함 된 파일은 부모 세그먼트에서 상속. <a href="#/docs/app/api-reference/functions/generate-metadata">↗ metadata object or generateMetadata function</a></li>
<li>레이아웃 메타데이터: 페이지의 위치를 파악한 이미지 파일은 동일한 또는 부모 세그먼트에 있는 레이아웃에 의해 형성된 <code>images</code>를 대체할 수 있습니다. 이 페이지가 해당 <code>images</code> 속성을 미미트할 때 적용됩니다.</li>
</ul>
<p>예를 들어, <code>app/blog/page.tsx</code>가 <code>openGraph.images</code>를 <code>['/custom-og.png']</code>에 설정하면, 페이지는 <code>/custom-og.png</code>를 사용하며, <code>app/blog/opengraph-image.png</code>가 존재합니다.</p>
<h2 id="image-files-jpg-png-gif">이미지 파일 (.jpg, .png, .gif)</h2>
<p><code>opengraph-image</code> 또는 <code>twitter-image</code> 이미지 파일을 배치하여 경로 세그먼트의 공유 이미지를 설정하는 이미지 파일을 사용합니다.</p>
<p>Next.js는 파일을 평가하고 앱의 <code>&lt;head&gt;</code> 요소에 적합한 태그를 자동으로 추가합니다.</p>
<table>
<thead>
<tr>
<th>파일 협약</th>
<th>지원된 파일 형식</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#opengraph-image"><code>opengraph-image</code></a></td>
<td><code>.jpg</code>, <code>.jpeg</code>, <code>.png</code>, <code>.gif</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#twitter-image"><code>twitter-image</code></a></td>
<td><code>.jpg</code>, <code>.jpeg</code>, <code>.png</code>, <code>.gif</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#opengraph-imagealttxt"><code>opengraph-image.alt</code></a></td>
<td><code>.txt</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#twitter-imagealttxt"><code>twitter-image.alt</code></a></td>
<td><code>.txt</code></td>
</tr>
</tbody></table>
<blockquote>
<p>알아 두기</p>
<p><code>twitter-image</code> 파일 크기는 <a href="https://developer.x.com/en/docs/x-for-websites/cards/overview/summary">5MB</a>를 초과하지 않아야 하며 <code>opengraph-image</code> 파일 크기는 <a href="https://developers.facebook.com/docs/sharing/webmasters/images">8MB</a>를 초과하지 않아야 합니다. 이미지 파일 크기는 이러한 제한을 초과하는 경우 빌드가 실패합니다.</p>
</blockquote>
<h3 id="opengraph-image"><code>opengraph-image</code></h3>
<p><code>opengraph-image.(jpg|jpeg|png|gif)</code> 이미지 파일을 경로 세그먼트에 추가합니다.</p>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="og:image" content="&lt;generated&gt;" /&gt;
&lt;meta property="og:image:type" content="&lt;generated&gt;" /&gt;
&lt;meta property="og:image:width" content="&lt;generated&gt;" /&gt;
&lt;meta property="og:image:height" content="&lt;generated&gt;" /&gt;</code></pre>
<h3 id="twitter-image"><code>twitter-image</code></h3>
<p><code>twitter-image.(jpg|jpeg|png|gif)</code> 이미지 파일을 경로 세그먼트에 추가합니다.</p>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="twitter:image" content="&lt;generated&gt;" /&gt;
&lt;meta name="twitter:image:type" content="&lt;generated&gt;" /&gt;
&lt;meta name="twitter:image:width" content="&lt;generated&gt;" /&gt;
&lt;meta name="twitter:image:height" content="&lt;generated&gt;" /&gt;</code></pre>
<h3 id="opengraph-imagealttxt"><code>opengraph-image.alt.txt</code></h3>
<p><code>opengraph-image.(jpg|jpeg|png|gif)</code> 이미지와 동일한 경로 세그먼트에서 <code>opengraph-image.alt.txt</code> 파일을 동반하면 alt 텍스트가 표시됩니다.</p>
<pre data-lang='txt title="opengraph-image.alt.txt"'><code>About Acme</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="og:image:alt" content="About Acme" /&gt;</code></pre>
<h3 id="twitter-imagealttxt"><code>twitter-image.alt.txt</code></h3>
<p><code>twitter-image.(jpg|jpeg|png|gif)</code> 이미지와 동일한 경로 세그먼트에서 <code>twitter-image.alt.txt</code> 파일을 동반하면 alt 텍스트가 표시됩니다.</p>
<pre data-lang='txt title="twitter-image.alt.txt"'><code>About Acme</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="twitter:image:alt" content="About Acme" /&gt;</code></pre>
<h2 id="generate-images-using-code-js-ts-tsx">코드 (.js, .ts, .tsx)를 사용하여 이미지를 생성</h2>
<p>문학 이미지 파일을 사용하는 외에도, 코드를 사용하여 프로그래밍 적으로 이미지를 생성 할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#image-files-jpg-png-gif">↗ literal image files</a></p>
<p><code>opengraph-image</code> 또는 <code>twitter-image</code> 경로를 생성하여 경로 세그먼트의 공유 이미지를 생성하여 기본 exports 함수를 내보내습니다.</p>
<table>
<thead>
<tr>
<th>파일 협약</th>
<th>지원된 파일 형식</th>
</tr>
</thead>
<tbody><tr>
<td><code>opengraph-image</code></td>
<td><code>.js</code>, <code>.ts</code>, .tx의 경우</td>
</tr>
<tr>
<td><code>twitter-image</code></td>
<td><code>.js</code>, <code>.ts</code>, .tx의 경우</td>
</tr>
</tbody></table>
<blockquote>
<p>알아 두기</p>
<ul>
<li>기본적으로 생성된 이미지는 요청시 API 또는 uncached 데이터를 사용하지 않는 한 (구조 시간 및 캐시에 생성) 을 최적화합니다. <a href="#/docs/app/glossary#prerendering">↗ statically optimized</a> <a href="#/docs/app/glossary#request-time-apis">↗ Request-time API</a></li>
<li><a href="#/docs/app/api-reference/functions/generate-image-metadata">generateImageMetadata</a>을 사용하여 동일한 파일에 여러 이미지를 생성 할 수 있습니다.</li>
<li><code>opengraph-image.js</code> 및 <code>twitter-image.js</code>는 요청시 API 또는 동적 설정 옵션을 사용하는 경우 기본적으로 캐시된 특수 경로 핸들러입니다. <a href="#/docs/app/glossary#request-time-apis">↗ Request-time API</a> <a href="#/docs/app/guides/caching-without-cache-components#dynamic">↗ dynamic config</a></li>
</ul>
</blockquote>
<p>이미지를 생성하는 가장 쉬운 방법은 <code>next/og</code>에서 <a href="#/docs/app/api-reference/functions/image-response">ImageResponse</a> API를 사용하는 것입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/about/opengraph-image.tsx"'><code>import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// Image metadata
export const alt = 'About Acme'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

const interSemiBold = await readFile(
  join(process.cwd(), 'assets/Inter-SemiBold.ttf')
)

// Image generation
export default async function Image() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      &lt;div
        style={{
          fontSize: 128,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        About Acme
      &lt;/div&gt;
    ),
    // ImageResponse options
    {
      // For convenience, we can re-use the exported opengraph-image
      // size config to also set the ImageResponse's width and height.
      ...size,
      fonts: [
        {
          name: 'Inter',
          data: interSemiBold,
          style: 'normal',
          weight: 400,
        },
      ],
    }
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/about/opengraph-image.js"'><code>import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// Image metadata
export const alt = 'About Acme'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

const interSemiBold = await readFile(
  join(process.cwd(), 'assets/Inter-SemiBold.ttf')
)

// Image generation
export default async function Image() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      &lt;div
        style={{
          fontSize: 128,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        About Acme
      &lt;/div&gt;
    ),
    // ImageResponse options
    {
      // For convenience, we can re-use the exported opengraph-image
      // size config to also set the ImageResponse's width and height.
      ...size,
      fonts: [
        {
          name: 'Inter',
          data: interSemiBold,
          style: 'normal',
          weight: 400,
        },
      ],
    }
  )
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="og:image" content="&lt;generated&gt;" /&gt;
&lt;meta property="og:image:alt" content="About Acme" /&gt;
&lt;meta property="og:image:type" content="image/png" /&gt;
&lt;meta property="og:image:width" content="1200" /&gt;
&lt;meta property="og:image:height" content="630" /&gt;</code></pre>
<h3 id="props">속성</h3>
<p>기본 내보내기 기능은 다음과 같은 props를받습니다.</p>
<h4 id="params-optional">(선택) <code>params</code></h4>
<p><code>opengraph-image</code> 또는 <code>twitter-image</code>에 루트 세그먼트에서 동적 경로 매개 변수 객체를 포함하는 객체에 대한 해결 약속은 위치에 배치됩니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic route parameters</a></p>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/functions/generate-image-metadata">generateImageMetadata</a>을 사용한다면, 함수는 <code>generateImageMetadata</code>에 의해 반환된 항목 중 하나에서 <code>id</code> 값에 대한 약속의 해결을 약속 <code>id</code> prop을 받게됩니다.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/[slug]/opengraph-image.tsx"'><code>export default async function Image({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/[slug]/opengraph-image.js"'><code>export default async function Image({ params }) {
  const { slug } = await params
  // ...
}</code></pre>
<table>
<thead>
<tr>
<th>경로</th>
<th>URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/shop/opengraph-image.js</code></td>
<td><code>/shop</code></td>
<td><code>undefined</code></td>
</tr>
<tr>
<td><code>app/shop/[slug]/opengraph-image.js</code></td>
<td><code>/shop/1</code></td>
<td><code>Promise&lt;{ slug: '1' }&gt;</code></td>
</tr>
<tr>
<td><code>app/shop/[tag]/[item]/opengraph-image.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>Promise&lt;{ tag: '1', item: '2' }&gt;</code></td>
</tr>
</tbody></table>
<h3 id="returns">반환값</h3>
<p>기본 내보내기 기능은 <code>Response</code>을 반환해야 합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>ImageResponse</code> satisfies 이 반환 유형.</p>
</blockquote>
<h3 id="config-exports">Config 내보내기</h3>
<p><code>alt</code>, <code>size</code>, <code>contentType</code> 변수를 <code>opengraph-image</code> 또는 <code>twitter-image</code> 경로로 내보내기하여 이미지의 메타데이터를 선택적으로 구성할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#alt"><code>alt</code></a></td>
<td><code>string</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#size"><code>size</code></a></td>
<td><code>{ width: number; height: number }</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#contenttype"><code>contentType</code></a></td>
<td><code>string</code> - 이미지 MIME 유형 <a href="https://developer.mozilla.org/docs/Web/HTTP/Basics_of_HTTP/MIME_types#image_types">↗ image MIME type</a></td>
</tr>
</tbody></table>
<h4 id="alt"><code>alt</code></h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="opengraph-image.tsx | twitter-image.tsx"'><code>export const alt = 'My images alt text'

export default function Image() {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="opengraph-image.js | twitter-image.js"'><code>export const alt = 'My images alt text'

export default function Image() {}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="og:image:alt" content="My images alt text" /&gt;</code></pre>
<h4 id="size"><code>size</code></h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="opengraph-image.tsx | twitter-image.tsx"'><code>export const size = { width: 1200, height: 630 }

export default function Image() {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="opengraph-image.js | twitter-image.js"'><code>export const size = { width: 1200, height: 630 }

export default function Image() {}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="og:image:width" content="1200" /&gt;
&lt;meta property="og:image:height" content="630" /&gt;</code></pre>
<h4 id="contenttype"><code>contentType</code></h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="opengraph-image.tsx | twitter-image.tsx"'><code>export const contentType = 'image/png'

export default function Image() {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="opengraph-image.js | twitter-image.js"'><code>export const contentType = 'image/png'

export default function Image() {}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="og:image:type" content="image/png" /&gt;</code></pre>
<h4 id="route-segment-config">라우트 세그먼트 설정</h4>
<p><code>opengraph-image</code> 및 <code>twitter-image</code>는 페이지와 레이아웃과 같은 경로 세그먼트 구성 옵션을 사용할 수 있는 <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>를 전문으로합니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config">↗ route segment configuration</a></p>
<h3 id="examples">예제</h3>
<h4 id="using-external-data">외부 데이터를 사용하여</h4>
<p>이 예제는 <code>params</code> 객체와 외부 데이터를 사용하여 이미지를 생성합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>기본적으로, 이 생성된 이미지는 기본적으로 최적화될 것입니다. 이 동작을 변경하기 위해 <code>fetch</code> <a href="#/docs/app/api-reference/functions/fetch">options</a> 또는 경로 세그먼트 <a href="#/docs/app/guides/caching-without-cache-components#route-segment-config-revalidate">options</a>를 구성할 수 있습니다.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/posts/[slug]/opengraph-image.tsx"'><code>import { ImageResponse } from 'next/og'

export const alt = 'About Acme'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  const post = await fetch(\`https://.../posts/\${slug}\`).then((res) =&gt;
    res.json()
  )

  return new ImageResponse(
    (
      &lt;div
        style={{
          fontSize: 48,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        {post.title}
      &lt;/div&gt;
    ),
    {
      ...size,
    }
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/posts/[slug]/opengraph-image.js"'><code>import { ImageResponse } from 'next/og'

export const alt = 'About Acme'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image({ params }) {
  const { slug } = await params
  const post = await fetch(\`https://.../posts/\${slug}\`).then((res) =&gt;
    res.json()
  )

  return new ImageResponse(
    (
      &lt;div
        style={{
          fontSize: 48,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        {post.title}
      &lt;/div&gt;
    ),
    {
      ...size,
    }
  )
}</code></pre>
<h4 id="using-nodejs-runtime-with-local-assets">Node.js 런타임을 로컬 자산으로 사용</h4>
<p>이 예제는 Node.js runtime을 사용하여 파일 시스템에서 로컬 이미지를 끌어서 <code>&lt;img&gt;</code> <code>src</code> 속성에 전달하며 base64 문자열 또는 <code>ArrayBuffer</code>로 전달합니다. 프로젝트 루트와 관련된 로컬 자산을 배치, 예를 들어 소스 파일.</p>
<p>자산은 요청 데이터에 의존하지 않습니다. 모듈 범위에서 한 번 읽으십시오. <a href="#/docs/app/getting-started/caching#predictable-values">예측 가능한 값</a>을 참조하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/opengraph-image.tsx"'><code>import { ImageResponse } from 'next/og'
import { join } from 'node:path'
import { readFile } from 'node:fs/promises'

const logoData = await readFile(join(process.cwd(), 'logo.png'), 'base64')
const logoSrc = \`data:image/png;base64,\${logoData}\`

export default async function Image() {
  return new ImageResponse(
    (
      &lt;div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        &lt;img src={logoSrc} height="100" /&gt;
      &lt;/div&gt;
    )
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/opengraph-image.js"'><code>import { ImageResponse } from 'next/og'
import { join } from 'node:path'
import { readFile } from 'node:fs/promises'

const logoData = await readFile(join(process.cwd(), 'logo.png'), 'base64')
const logoSrc = \`data:image/png;base64,\${logoData}\`

export default async function Image() {
  return new ImageResponse(
    (
      &lt;div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        &lt;img src={logoSrc} height="100" /&gt;
      &lt;/div&gt;
    )
  )
}</code></pre>
<p><code>&lt;img&gt;</code> 요소의 <code>src</code> 속성에 <code>ArrayBuffer</code>를 전달하는 것은 HTML spec의 일부가 아닙니다. 다음 /og에 의해 사용되는 렌더링 엔진은 그것을 지원하지만 TypeScript 정의가 spec을 따르기 때문에 <code>@ts-expect-error</code> 지시어를 필요로하거나 이 기능을 사용하기와 유사합니다. <a href="https://github.com/vercel/satori/issues/606#issuecomment-2144000453">↗ feature</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/opengraph-image.tsx"'><code>import { ImageResponse } from 'next/og'
import { join } from 'node:path'
import { readFile } from 'node:fs/promises'

const logoData = await readFile(join(process.cwd(), 'logo.png'))
const logoSrc = Uint8Array.from(logoData).buffer

export default async function Image() {
  return new ImageResponse(
    (
      &lt;div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        {/* @ts-expect-error Satori accepts ArrayBuffer/typed arrays for &lt;img src&gt; at runtime */}
        &lt;img src={logoSrc} height="100" /&gt;
      &lt;/div&gt;
    )
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/opengraph-image.js"'><code>import { ImageResponse } from 'next/og'
import { join } from 'node:path'
import { readFile } from 'node:fs/promises'

const logoData = await readFile(join(process.cwd(), 'logo.png'))
const logoSrc = Uint8Array.from(logoData).buffer

export default async function Image() {
  return new ImageResponse(
    (
      &lt;div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        &lt;img src={logoSrc} height="100" /&gt;
      &lt;/div&gt;
    )
  )
}</code></pre>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="a-file-based-image-isnt-used">파일 기반 이미지는 사용하지 않습니다.</h3>
<p>페이지가 다른 이미지를 colocated <code>opengraph-image</code> 또는 <code>twitter-image</code> 파일로부터 사용한다면:</p>
<ol>
<li>페이지를 검사하는 렌더링 <code>og:image</code> 또는 <code>twitter:image</code> 메타 태그 선택된 이미지 URL을 찾을 수 있습니다. 파일 기반 이미지 경로는 여전히 페이지의 메타 데이터 포인트가 다른 곳에서도 이미지를 제공 할 수 있습니다.</li>
<li>페이지의 메타데이터 내보내기에서 <code>openGraph.images</code> 또는 <code>twitter.images</code>를 확인하여 공유 객체로부터 복사한 속성을 포함하여 <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#precedence-with-metadata-exports">↗ metadata export</a></li>
<li>해당 <code>images</code> 속성을 완전히 사용하여 colocated 파일을 사용합니다.</li>
</ol>
<blockquote>
<p>알아 두기</p>
<p><code>images</code>을 <code>[]</code>, <code>null</code> 또는 <code>undefined</code>로 설정하면 파일 기반 이미지를 여전히 삭제합니다. Twitter에서는 <code>[]</code> 만이 Graph <code>images</code>을 열어서 떨어 뜨림을 억제합니다.</p>
</blockquote>
<h3 id="an-inherited-image-disappears">상속 이미지가 사라진다.</h3>
<p>children 경로가 <code>openGraph</code> 또는 <code>twitter</code>를 <code>images</code>없이 정의하고 위치를 찾을 수없는 이미지 파일을 사용하면 <code>images</code>을 상속 할 수 있습니다. 상속 된 필드를 유지하는 방법에 대한 메타 데이터 해시를 참조하십시오. <a href="#/docs/app/api-reference/functions/generate-metadata#merging">↗ metadata merging</a></p>
<h3 id="using-an-image-in-a-catch-all-segment">catch-all 세그먼트에 이미지를 사용하는</h3>
<p><code>opengraph-image</code> 및 <code>twitter-image</code> 파일은 캐치 (<code>[...slug]</code>) 또는 옵션 캐치 (<code>[[...slug]]</code>) 세그먼트 내부에 배치 할 수 없습니다. 모든 세그먼트는 경로의 마지막 세그먼트가 있어야하므로 <code>/blog/[...slug]/opengraph-image</code>와 같은 이미지 경로는 일치 할 수 없습니다. Next.js는 이러한 파일에 대한 오류를 보여줍니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#catch-all-segments">↗ catch-all</a> <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#optional-catch-all-segments">↗ optional catch-all</a></p>
<p>대신, 캐치 모든 세그먼트 밖에 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>에서 이미지를 제공, <a href="#/docs/app/api-reference/functions/generate-metadata">generateMetadata</a>에서 참조 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/og/[...slug]/route.tsx"'><code>import { ImageResponse } from 'next/og'

export async function GET(
  request: Request,
  { params }: { params: Promise&lt;{ slug: string[] }&gt; }
) {
  const { slug } = await params

  return new ImageResponse(
    &lt;div style={{ fontSize: 64, display: 'flex' }}&gt;{slug.join(' / ')}&lt;/div&gt;,
    { width: 1200, height: 630 }
  )
}</code></pre>
<pre data-lang='tsx title="app/blog/[...slug]/page.tsx"'><code>import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise&lt;{ slug: string[] }&gt;
}): Promise&lt;Metadata&gt; {
  const { slug } = await params
  const image = \`/og/\${slug.map(encodeURIComponent).join('/')}\`

  return {
    openGraph: { images: [image] },
    twitter: { images: [image] },
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/og/[...slug]/route.js"'><code>import { ImageResponse } from 'next/og'

export async function GET(request, { params }) {
  const { slug } = await params

  return new ImageResponse(
    &lt;div style={{ fontSize: 64, display: 'flex' }}&gt;{slug.join(' / ')}&lt;/div&gt;,
    { width: 1200, height: 630 }
  )
}</code></pre>
<pre data-lang='jsx title="app/blog/[...slug]/page.js"'><code>export async function generateMetadata({ params }) {
  const { slug } = await params
  const image = \`/og/\${slug.map(encodeURIComponent).join('/')}\`

  return {
    openGraph: { images: [image] },
    twitter: { images: [image] },
  }
}</code></pre>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.0.0</code></td>
<td><code>params</code>은 이제 객체에 해결하는 약속입니다.</td>
</tr>
<tr>
<td><code>v13.3.0</code></td>
<td><code>opengraph-image</code> 및 <code>twitter-image</code> 도입.</td>
</tr>
</tbody></table>
`,
  en: `<p>The <code>opengraph-image</code> and <code>twitter-image</code> file conventions allow you to set Open Graph and Twitter images for a route segment.</p>
<p>They are useful for setting the images that appear on social networks and messaging apps when a user shares a link to your site.</p>
<p>There are two ways to set Open Graph and Twitter images:</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#image-files-jpg-png-gif">Using image files (.jpg, .png, .gif)</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#generate-images-using-code-js-ts-tsx">Using code to generate images (.js, .ts, .tsx)</a></li>
</ul>
<h2 id="precedence-with-metadata-exports">Precedence with metadata exports</h2>
<p>These rules apply to both static image files and generated images, following <a href="#/docs/app/api-reference/functions/generate-metadata#ordering">metadata ordering</a>:</p>
<ul>
<li><strong>Page metadata</strong>: A page's explicit <code>openGraph.images</code> or <code>twitter.images</code> from its <a href="#/docs/app/api-reference/functions/generate-metadata"><code>metadata</code> object or <code>generateMetadata</code> function</a> overrides the corresponding <code>opengraph-image</code> or <code>twitter-image</code> file. This includes files in the same segment and images inherited from parent segments.</li>
<li><strong>Layout metadata</strong>: A page's colocated image file can replace images configured by a layout in the same or a parent segment. This applies when the page omits the corresponding <code>images</code> property.</li>
</ul>
<p>For example, if <code>app/blog/page.tsx</code> sets <code>openGraph.images</code> to <code>['/custom-og.png']</code>, the page uses <code>/custom-og.png</code> even when <code>app/blog/opengraph-image.png</code> exists.</p>
<h2 id="image-files-jpg-png-gif">Image files (.jpg, .png, .gif)</h2>
<p>Use an image file to set a route segment's shared image by placing an <code>opengraph-image</code> or <code>twitter-image</code> image file in the segment.</p>
<p>Next.js will evaluate the file and automatically add the appropriate tags to your app's <code>&lt;head&gt;</code> element.</p>
<table>
<thead>
<tr>
<th>File convention</th>
<th>Supported file types</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#opengraph-image"><code>opengraph-image</code></a></td>
<td><code>.jpg</code>, <code>.jpeg</code>, <code>.png</code>, <code>.gif</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#twitter-image"><code>twitter-image</code></a></td>
<td><code>.jpg</code>, <code>.jpeg</code>, <code>.png</code>, <code>.gif</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#opengraph-imagealttxt"><code>opengraph-image.alt</code></a></td>
<td><code>.txt</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#twitter-imagealttxt"><code>twitter-image.alt</code></a></td>
<td><code>.txt</code></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The <code>twitter-image</code> file size must not exceed <a href="https://developer.x.com/en/docs/x-for-websites/cards/overview/summary">5MB</a>, and the <code>opengraph-image</code> file size must not exceed <a href="https://developers.facebook.com/docs/sharing/webmasters/images">8MB</a>. If the image file size exceeds these limits, the build will fail.</p>
</blockquote>
<h3 id="opengraph-image"><code>opengraph-image</code></h3>
<p>Add an <code>opengraph-image.(jpg|jpeg|png|gif)</code> image file to any route segment.</p>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="og:image" content="&lt;generated&gt;" /&gt;
&lt;meta property="og:image:type" content="&lt;generated&gt;" /&gt;
&lt;meta property="og:image:width" content="&lt;generated&gt;" /&gt;
&lt;meta property="og:image:height" content="&lt;generated&gt;" /&gt;</code></pre>
<h3 id="twitter-image"><code>twitter-image</code></h3>
<p>Add a <code>twitter-image.(jpg|jpeg|png|gif)</code> image file to any route segment.</p>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="twitter:image" content="&lt;generated&gt;" /&gt;
&lt;meta name="twitter:image:type" content="&lt;generated&gt;" /&gt;
&lt;meta name="twitter:image:width" content="&lt;generated&gt;" /&gt;
&lt;meta name="twitter:image:height" content="&lt;generated&gt;" /&gt;</code></pre>
<h3 id="opengraph-imagealttxt"><code>opengraph-image.alt.txt</code></h3>
<p>Add an accompanying <code>opengraph-image.alt.txt</code> file in the same route segment as the <code>opengraph-image.(jpg|jpeg|png|gif)</code> image its alt text.</p>
<pre data-lang='txt title="opengraph-image.alt.txt"'><code>About Acme</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="og:image:alt" content="About Acme" /&gt;</code></pre>
<h3 id="twitter-imagealttxt"><code>twitter-image.alt.txt</code></h3>
<p>Add an accompanying <code>twitter-image.alt.txt</code> file in the same route segment as the <code>twitter-image.(jpg|jpeg|png|gif)</code> image its alt text.</p>
<pre data-lang='txt title="twitter-image.alt.txt"'><code>About Acme</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta name="twitter:image:alt" content="About Acme" /&gt;</code></pre>
<h2 id="generate-images-using-code-js-ts-tsx">Generate images using code (.js, .ts, .tsx)</h2>
<p>In addition to using <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#image-files-jpg-png-gif">literal image files</a>, you can programmatically <strong>generate</strong> images using code.</p>
<p>Generate a route segment's shared image by creating an <code>opengraph-image</code> or <code>twitter-image</code> route that default exports a function.</p>
<table>
<thead>
<tr>
<th>File convention</th>
<th>Supported file types</th>
</tr>
</thead>
<tbody><tr>
<td><code>opengraph-image</code></td>
<td><code>.js</code>, <code>.ts</code>, <code>.tsx</code></td>
</tr>
<tr>
<td><code>twitter-image</code></td>
<td><code>.js</code>, <code>.ts</code>, <code>.tsx</code></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>By default, generated images are <a href="#/docs/app/glossary#prerendering"><strong>statically optimized</strong></a> (generated at build time and cached) unless they use <a href="#/docs/app/glossary#request-time-apis">Request-time APIs</a> or uncached data.</li>
<li>You can generate multiple Images in the same file using <a href="#/docs/app/api-reference/functions/generate-image-metadata"><code>generateImageMetadata</code></a>.</li>
<li><code>opengraph-image.js</code> and <code>twitter-image.js</code> are special Route Handlers that are cached by default unless it uses a <a href="#/docs/app/glossary#request-time-apis">Request-time API</a> or <a href="#/docs/app/guides/caching-without-cache-components#dynamic">dynamic config</a> option.</li>
</ul>
</blockquote>
<p>The easiest way to generate an image is to use the <a href="#/docs/app/api-reference/functions/image-response">ImageResponse</a> API from <code>next/og</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/about/opengraph-image.tsx"'><code>import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// Image metadata
export const alt = 'About Acme'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

const interSemiBold = await readFile(
  join(process.cwd(), 'assets/Inter-SemiBold.ttf')
)

// Image generation
export default async function Image() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      &lt;div
        style={{
          fontSize: 128,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        About Acme
      &lt;/div&gt;
    ),
    // ImageResponse options
    {
      // For convenience, we can re-use the exported opengraph-image
      // size config to also set the ImageResponse's width and height.
      ...size,
      fonts: [
        {
          name: 'Inter',
          data: interSemiBold,
          style: 'normal',
          weight: 400,
        },
      ],
    }
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/about/opengraph-image.js"'><code>import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// Image metadata
export const alt = 'About Acme'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

const interSemiBold = await readFile(
  join(process.cwd(), 'assets/Inter-SemiBold.ttf')
)

// Image generation
export default async function Image() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      &lt;div
        style={{
          fontSize: 128,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        About Acme
      &lt;/div&gt;
    ),
    // ImageResponse options
    {
      // For convenience, we can re-use the exported opengraph-image
      // size config to also set the ImageResponse's width and height.
      ...size,
      fonts: [
        {
          name: 'Inter',
          data: interSemiBold,
          style: 'normal',
          weight: 400,
        },
      ],
    }
  )
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="og:image" content="&lt;generated&gt;" /&gt;
&lt;meta property="og:image:alt" content="About Acme" /&gt;
&lt;meta property="og:image:type" content="image/png" /&gt;
&lt;meta property="og:image:width" content="1200" /&gt;
&lt;meta property="og:image:height" content="630" /&gt;</code></pre>
<h3 id="props">Props</h3>
<p>The default export function receives the following props:</p>
<h4 id="params-optional"><code>params</code> (optional)</h4>
<p>A promise that resolves to an object containing the <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic route parameters</a> object from the root segment down to the segment <code>opengraph-image</code> or <code>twitter-image</code> is colocated in.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you use <a href="#/docs/app/api-reference/functions/generate-image-metadata"><code>generateImageMetadata</code></a>, the function will also receive an <code>id</code> prop that is a promise resolving to the <code>id</code> value from one of the items returned by <code>generateImageMetadata</code>.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/[slug]/opengraph-image.tsx"'><code>export default async function Image({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/[slug]/opengraph-image.js"'><code>export default async function Image({ params }) {
  const { slug } = await params
  // ...
}</code></pre>
<table>
<thead>
<tr>
<th>Route</th>
<th>URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/shop/opengraph-image.js</code></td>
<td><code>/shop</code></td>
<td><code>undefined</code></td>
</tr>
<tr>
<td><code>app/shop/[slug]/opengraph-image.js</code></td>
<td><code>/shop/1</code></td>
<td><code>Promise&lt;{ slug: '1' }&gt;</code></td>
</tr>
<tr>
<td><code>app/shop/[tag]/[item]/opengraph-image.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>Promise&lt;{ tag: '1', item: '2' }&gt;</code></td>
</tr>
</tbody></table>
<h3 id="returns">Returns</h3>
<p>The default export function should return a <code>Response</code>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>ImageResponse</code> satisfies this return type.</p>
</blockquote>
<h3 id="config-exports">Config exports</h3>
<p>You can optionally configure the image's metadata by exporting <code>alt</code>, <code>size</code>, and <code>contentType</code> variables from <code>opengraph-image</code> or <code>twitter-image</code> route.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#alt"><code>alt</code></a></td>
<td><code>string</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#size"><code>size</code></a></td>
<td><code>{ width: number; height: number }</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#contenttype"><code>contentType</code></a></td>
<td><code>string</code> - <a href="https://developer.mozilla.org/docs/Web/HTTP/Basics_of_HTTP/MIME_types#image_types">image MIME type</a></td>
</tr>
</tbody></table>
<h4 id="alt"><code>alt</code></h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="opengraph-image.tsx | twitter-image.tsx"'><code>export const alt = 'My images alt text'

export default function Image() {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="opengraph-image.js | twitter-image.js"'><code>export const alt = 'My images alt text'

export default function Image() {}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="og:image:alt" content="My images alt text" /&gt;</code></pre>
<h4 id="size"><code>size</code></h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="opengraph-image.tsx | twitter-image.tsx"'><code>export const size = { width: 1200, height: 630 }

export default function Image() {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="opengraph-image.js | twitter-image.js"'><code>export const size = { width: 1200, height: 630 }

export default function Image() {}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="og:image:width" content="1200" /&gt;
&lt;meta property="og:image:height" content="630" /&gt;</code></pre>
<h4 id="contenttype"><code>contentType</code></h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="opengraph-image.tsx | twitter-image.tsx"'><code>export const contentType = 'image/png'

export default function Image() {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="opengraph-image.js | twitter-image.js"'><code>export const contentType = 'image/png'

export default function Image() {}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;meta property="og:image:type" content="image/png" /&gt;</code></pre>
<h4 id="route-segment-config">Route Segment Config</h4>
<p><code>opengraph-image</code> and <code>twitter-image</code> are specialized <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> that can use the same <a href="#/docs/app/api-reference/file-conventions/route-segment-config">route segment configuration</a> options as Pages and Layouts.</p>
<h3 id="examples">Examples</h3>
<h4 id="using-external-data">Using external data</h4>
<p>This example uses the <code>params</code> object and external data to generate the image.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>By default, this generated image will be statically optimized. You can configure the individual <code>fetch</code> <a href="#/docs/app/api-reference/functions/fetch"><code>options</code></a> or route segments <a href="#/docs/app/guides/caching-without-cache-components#route-segment-config-revalidate">options</a> to change this behavior.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/posts/[slug]/opengraph-image.tsx"'><code>import { ImageResponse } from 'next/og'

export const alt = 'About Acme'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  const post = await fetch(\`https://.../posts/\${slug}\`).then((res) =&gt;
    res.json()
  )

  return new ImageResponse(
    (
      &lt;div
        style={{
          fontSize: 48,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        {post.title}
      &lt;/div&gt;
    ),
    {
      ...size,
    }
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/posts/[slug]/opengraph-image.js"'><code>import { ImageResponse } from 'next/og'

export const alt = 'About Acme'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image({ params }) {
  const { slug } = await params
  const post = await fetch(\`https://.../posts/\${slug}\`).then((res) =&gt;
    res.json()
  )

  return new ImageResponse(
    (
      &lt;div
        style={{
          fontSize: 48,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        {post.title}
      &lt;/div&gt;
    ),
    {
      ...size,
    }
  )
}</code></pre>
<h4 id="using-nodejs-runtime-with-local-assets">Using Node.js runtime with local assets</h4>
<p>These examples use the Node.js runtime to fetch a local image from the file system and pass it to the <code>&lt;img&gt;</code> <code>src</code> attribute, either as a base64 string or an <code>ArrayBuffer</code>. Place the local asset relative to the project root, not the example source file.</p>
<p>The asset doesn't depend on request data, so read it once at module scope. See <a href="#/docs/app/getting-started/caching#predictable-values">Predictable values</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/opengraph-image.tsx"'><code>import { ImageResponse } from 'next/og'
import { join } from 'node:path'
import { readFile } from 'node:fs/promises'

const logoData = await readFile(join(process.cwd(), 'logo.png'), 'base64')
const logoSrc = \`data:image/png;base64,\${logoData}\`

export default async function Image() {
  return new ImageResponse(
    (
      &lt;div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        &lt;img src={logoSrc} height="100" /&gt;
      &lt;/div&gt;
    )
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/opengraph-image.js"'><code>import { ImageResponse } from 'next/og'
import { join } from 'node:path'
import { readFile } from 'node:fs/promises'

const logoData = await readFile(join(process.cwd(), 'logo.png'), 'base64')
const logoSrc = \`data:image/png;base64,\${logoData}\`

export default async function Image() {
  return new ImageResponse(
    (
      &lt;div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        &lt;img src={logoSrc} height="100" /&gt;
      &lt;/div&gt;
    )
  )
}</code></pre>
<p>Passing an <code>ArrayBuffer</code> to the <code>src</code> attribute of an <code>&lt;img&gt;</code> element is not part of the HTML spec. The rendering engine used by <code>next/og</code> supports it, but because TypeScript definitions follow the spec, you need a <code>@ts-expect-error</code> directive or similar to use this <a href="https://github.com/vercel/satori/issues/606#issuecomment-2144000453">feature</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/opengraph-image.tsx"'><code>import { ImageResponse } from 'next/og'
import { join } from 'node:path'
import { readFile } from 'node:fs/promises'

const logoData = await readFile(join(process.cwd(), 'logo.png'))
const logoSrc = Uint8Array.from(logoData).buffer

export default async function Image() {
  return new ImageResponse(
    (
      &lt;div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        {/* @ts-expect-error Satori accepts ArrayBuffer/typed arrays for &lt;img src&gt; at runtime */}
        &lt;img src={logoSrc} height="100" /&gt;
      &lt;/div&gt;
    )
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/opengraph-image.js"'><code>import { ImageResponse } from 'next/og'
import { join } from 'node:path'
import { readFile } from 'node:fs/promises'

const logoData = await readFile(join(process.cwd(), 'logo.png'))
const logoSrc = Uint8Array.from(logoData).buffer

export default async function Image() {
  return new ImageResponse(
    (
      &lt;div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      &gt;
        &lt;img src={logoSrc} height="100" /&gt;
      &lt;/div&gt;
    )
  )
}</code></pre>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="a-file-based-image-isnt-used">A file-based image isn't used</h3>
<p>If a page uses a different image from its colocated <code>opengraph-image</code> or <code>twitter-image</code> file:</p>
<ol>
<li>Inspect the page's rendered <code>og:image</code> or <code>twitter:image</code> meta tag to find the selected image URL. A file-based image route can still serve an image even when the page's metadata points elsewhere.</li>
<li>Check for <code>openGraph.images</code> or <code>twitter.images</code> in the page's <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#precedence-with-metadata-exports">metadata export</a>, including properties copied from shared objects.</li>
<li>Omit the corresponding <code>images</code> property entirely to use the colocated file.</li>
</ol>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Setting <code>images</code> to <code>[]</code>, <code>null</code>, or <code>undefined</code> still overrides the file-based image. For Twitter, only <code>[]</code> also suppresses fallback to resolved Open Graph images.</p>
</blockquote>
<h3 id="an-inherited-image-disappears">An inherited image disappears</h3>
<p>When a child route defines <code>openGraph</code> or <code>twitter</code> without <code>images</code> and has no colocated image file, it can lose inherited images. See <a href="#/docs/app/api-reference/functions/generate-metadata#merging">metadata merging</a> for how to retain inherited fields.</p>
<h3 id="using-an-image-in-a-catch-all-segment">Using an image in a catch-all segment</h3>
<p><code>opengraph-image</code> and <code>twitter-image</code> files can't be placed inside a <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#catch-all-segments">catch-all</a> (<code>[...slug]</code>) or <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#optional-catch-all-segments">optional catch-all</a> (<code>[[...slug]]</code>) segment. A catch-all segment must be the last segment of a route, so an image route such as <code>/blog/[...slug]/opengraph-image</code> can never be matched. Next.js reports an error for these files.</p>
<p>Instead, serve the image from a <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a> outside of the catch-all segment, and reference it from <a href="#/docs/app/api-reference/functions/generate-metadata"><code>generateMetadata</code></a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/og/[...slug]/route.tsx"'><code>import { ImageResponse } from 'next/og'

export async function GET(
  request: Request,
  { params }: { params: Promise&lt;{ slug: string[] }&gt; }
) {
  const { slug } = await params

  return new ImageResponse(
    &lt;div style={{ fontSize: 64, display: 'flex' }}&gt;{slug.join(' / ')}&lt;/div&gt;,
    { width: 1200, height: 630 }
  )
}</code></pre>
<pre data-lang='tsx title="app/blog/[...slug]/page.tsx"'><code>import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise&lt;{ slug: string[] }&gt;
}): Promise&lt;Metadata&gt; {
  const { slug } = await params
  const image = \`/og/\${slug.map(encodeURIComponent).join('/')}\`

  return {
    openGraph: { images: [image] },
    twitter: { images: [image] },
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/og/[...slug]/route.js"'><code>import { ImageResponse } from 'next/og'

export async function GET(request, { params }) {
  const { slug } = await params

  return new ImageResponse(
    &lt;div style={{ fontSize: 64, display: 'flex' }}&gt;{slug.join(' / ')}&lt;/div&gt;,
    { width: 1200, height: 630 }
  )
}</code></pre>
<pre data-lang='jsx title="app/blog/[...slug]/page.js"'><code>export async function generateMetadata({ params }) {
  const { slug } = await params
  const image = \`/og/\${slug.map(encodeURIComponent).join('/')}\`

  return {
    openGraph: { images: [image] },
    twitter: { images: [image] },
  }
}</code></pre>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.0.0</code></td>
<td><code>params</code> is now a promise that resolves to an object</td>
</tr>
<tr>
<td><code>v13.3.0</code></td>
<td><code>opengraph-image</code> and <code>twitter-image</code> introduced.</td>
</tr>
</tbody></table>
`
})
