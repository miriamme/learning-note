registerDocument("/docs/app/api-reference/functions/image-response", {
  ko: `<p><code>ImageResponse</code> 생성기는 JSX 및 CSS를 사용하여 동적 이미지를 생성 할 수 있습니다. 이것은 Open Graph 이미지, Twitter 카드 등과 같은 소셜 미디어 이미지를 생성하는 데 유용합니다.</p>
<h2 id="reference">레퍼런스</h2>
<h3 id="parameters">매개변수</h3>
<p>다음 매개 변수는 <code>ImageResponse</code>에 사용할 수 있습니다.</p>
<pre data-lang="jsx"><code>import { ImageResponse } from 'next/og'

new ImageResponse(
  element: ReactElement,
  options: {
    width?: number = 1200
    height?: number = 630
    emoji?: 'twemoji' | 'blobmoji' | 'noto' | 'openmoji' = 'twemoji',
    fonts?: {
      name: string,
      data: ArrayBuffer,
      weight: number,
      style: 'normal' | 'italic'
    }[]
    debug?: boolean = false
    renderer?: 'resvg' | 'sharp' = 'resvg'

    // Options that will be passed to the HTTP response
    status?: number = 200
    statusText?: string
    headers?: Record&lt;string, string&gt;
  },
)</code></pre>
<p>기본 렌더링기는 <code>resvg</code>입니다. <code>sharp</code> 렌더는 Node.js 런타임에서만 사용할 수 있으며 <code>sharp</code> 패키지를 설치해야 하며 <code>resvg</code>로 다시 떨어지는 경우도 있습니다. Edge 런타임은 항상 <code>resvg</code>을 사용합니다. 이미지 소스가 사용자 제어될 때 <code>sharp</code>를 사용하지 마십시오. 기본 라이브러리를 통해 비수탁된 SVG를 훔치는 것부터. <code>sharp</code>로 전환하면 <code>resvg</code>에서 약간 다를 수 있는 출력과 일치해야 할 때 그렇지 않으면 유효하다.</p>
<blockquote>
<p>Vercel OG 놀이터에서 예제를 사용할 수 있습니다. <a href="https://og-playground.vercel.app/">↗ Vercel OG Playground</a></p>
</blockquote>
<h3 id="supported-html-and-css-features">HTML 및 CSS 기능 지원</h3>
<p><code>ImageResponse</code>은 Flexbox 및 절대 위치, 사용자 정의 글꼴, 텍스트 포장, 중심, 및 배열 된 이미지를 포함한 일반적인 CSS 특성을 지원합니다.</p>
<p>지원된 HTML 및 CSS 기능 목록을 위한 Satori 문서 참조. <a href="https://github.com/vercel/satori#css">↗ Satori’s documentation</a></p>
<h2 id="behavior">동작 방식</h2>
<ul>
<li><code>ImageResponse</code>는 <a href="https://vercel.com/docs/og-image-generation">@vercel/og</a>, <a href="https://github.com/vercel/satori">Satori</a>, 그리고 HTML과 CSS를 PNG로 변환하는 Resvg을 사용합니다.</li>
<li>CSS 속성의 flexbox 및 하위 세트만 지원됩니다. 고급 레이아웃 (예 : <code>display: grid</code>)은 작동하지 않습니다.</li>
<li><code>500KB</code>의 최대 번들 크기. 번들 크기는 JSX, CSS, 글꼴, 이미지 및 기타 자산을 포함합니다. 제한을 초과하면 모든 자산의 크기를 줄이거나 런타임에 묶는 것을 고려하십시오.</li>
<li><code>ttf</code>, <code>otf</code>, <code>woff</code> 글꼴 형식만 지원됩니다. 글꼴 파싱 속도 극대화하려면 <code>ttf</code> 또는 <code>otf</code>는 <code>woff</code> 이상 선호됩니다.</li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="route-handlers">라우트 핸들러</h3>
<p><code>ImageResponse</code>은 Route Handlers에서 사용되며, 요청 시간에 이미지를 동적으로 생성 할 수 있습니다.</p>
<pre data-lang='jsx title="app/api/route.js"'><code>import { ImageResponse } from 'next/og'

export async function GET() {
  try {
    return new ImageResponse(
      (
        &lt;div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'white',
            padding: '40px',
          }}
        &gt;
          &lt;div
            style={{
              fontSize: 60,
              fontWeight: 'bold',
              color: 'black',
              textAlign: 'center',
            }}
          &gt;
            Welcome to My Site
          &lt;/div&gt;
          &lt;div
            style={{
              fontSize: 30,
              color: '#666',
              marginTop: '20px',
            }}
          &gt;
            Generated with Next.js ImageResponse
          &lt;/div&gt;
        &lt;/div&gt;
      ),
      {
        width: 1200,
        height: 630,
      }
    )
  } catch (e) {
    console.log(\`\${e.message}\`)
    return new Response(\`Failed to generate the image\`, {
      status: 500,
    })
  }
}</code></pre>
<h3 id="file-based-metadata">File-based Metadata</h3>
<p><code>ImageResponse</code>을 <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">opengraph-image.tsx</a> 파일에서 사용하여 빌드 시간 또는 동적으로 배치 할 수 있습니다.</p>
<pre data-lang='tsx title="app/opengraph-image.tsx"'><code>import { ImageResponse } from 'next/og'

// Image metadata
export const alt = 'My site'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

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
        My site
      &lt;/div&gt;
    ),
    // ImageResponse options
    {
      // For convenience, we can re-use the exported opengraph-image
      // size config to also set the ImageResponse's width and height.
      ...size,
    }
  )
}</code></pre>
<h3 id="custom-fonts">사용자 정의 글꼴</h3>
<p><code>fonts</code> 배열을 옵션으로 제공함으로써 <code>ImageResponse</code>에서 사용자 정의 <code>fonts</code>를 사용할 수 있습니다. 글꼴은 요청 데이터에 따라 다르지 않습니다. 모듈 범위에서 한 번 읽으십시오. <a href="#/docs/app/getting-started/caching#predictable-values">예측 가능한 값</a>을 참조하십시오.</p>
<pre data-lang='tsx title="app/opengraph-image.tsx"'><code>import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// Image metadata
export const alt = 'My site'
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
      // ...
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
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v14.0.0</code></td>
<td><code>ImageResponse</code>는 <code>next/server</code>에서 <code>next/og</code>로 이동</td>
</tr>
<tr>
<td><code>v13.3.0</code></td>
<td><code>ImageResponse</code>는 <code>next/server</code>에서 가져오기될 수 있습니다.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>ImageResponse</code>는 <code>@vercel/og</code> 패키지를 통해 도입되었습니다.</td>
</tr>
</tbody></table>
`,
  en: `<p>The <code>ImageResponse</code> constructor allows you to generate dynamic images using JSX and CSS. This is useful for generating social media images such as Open Graph images, Twitter cards, and more.</p>
<h2 id="reference">Reference</h2>
<h3 id="parameters">Parameters</h3>
<p>The following parameters are available for <code>ImageResponse</code>:</p>
<pre data-lang="jsx"><code>import { ImageResponse } from 'next/og'

new ImageResponse(
  element: ReactElement,
  options: {
    width?: number = 1200
    height?: number = 630
    emoji?: 'twemoji' | 'blobmoji' | 'noto' | 'openmoji' = 'twemoji',
    fonts?: {
      name: string,
      data: ArrayBuffer,
      weight: number,
      style: 'normal' | 'italic'
    }[]
    debug?: boolean = false
    renderer?: 'resvg' | 'sharp' = 'resvg'

    // Options that will be passed to the HTTP response
    status?: number = 200
    statusText?: string
    headers?: Record&lt;string, string&gt;
  },
)</code></pre>
<p>The default renderer is <code>resvg</code>. The <code>sharp</code> renderer is only available in the Node.js runtime, requires the <code>sharp</code> package to be installed, and falls back to <code>resvg</code> when it is not. The Edge runtime always uses <code>resvg</code>. Do not use <code>sharp</code> when image sources are user-controlled, since it rasterizes untrusted SVG through native libraries. Switching to <code>sharp</code> is otherwise valid when you need to match its output, which can differ slightly from <code>resvg</code>.</p>
<blockquote>
<p>Examples are available in the <a href="https://og-playground.vercel.app/">Vercel OG Playground</a>.</p>
</blockquote>
<h3 id="supported-html-and-css-features">Supported HTML and CSS features</h3>
<p><code>ImageResponse</code> supports common CSS properties including flexbox and absolute positioning, custom fonts, text wrapping, centering, and nested images.</p>
<p>Please refer to <a href="https://github.com/vercel/satori#css">Satori’s documentation</a> for a list of supported HTML and CSS features.</p>
<h2 id="behavior">Behavior</h2>
<ul>
<li><code>ImageResponse</code> uses <a href="https://vercel.com/docs/og-image-generation">@vercel/og</a>, <a href="https://github.com/vercel/satori">Satori</a>, and Resvg to convert HTML and CSS into PNG.</li>
<li>Only flexbox and a subset of CSS properties are supported. Advanced layouts (e.g. <code>display: grid</code>) will not work.</li>
<li>Maximum bundle size of <code>500KB</code>. The bundle size includes your JSX, CSS, fonts, images, and any other assets. If you exceed the limit, consider reducing the size of any assets or fetching at runtime.</li>
<li>Only <code>ttf</code>, <code>otf</code>, and <code>woff</code> font formats are supported. To maximize the font parsing speed, <code>ttf</code> or <code>otf</code> are preferred over <code>woff</code>.</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="route-handlers">Route Handlers</h3>
<p><code>ImageResponse</code> can be used in Route Handlers to generate images dynamically at request time.</p>
<pre data-lang='jsx title="app/api/route.js"'><code>import { ImageResponse } from 'next/og'

export async function GET() {
  try {
    return new ImageResponse(
      (
        &lt;div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'white',
            padding: '40px',
          }}
        &gt;
          &lt;div
            style={{
              fontSize: 60,
              fontWeight: 'bold',
              color: 'black',
              textAlign: 'center',
            }}
          &gt;
            Welcome to My Site
          &lt;/div&gt;
          &lt;div
            style={{
              fontSize: 30,
              color: '#666',
              marginTop: '20px',
            }}
          &gt;
            Generated with Next.js ImageResponse
          &lt;/div&gt;
        &lt;/div&gt;
      ),
      {
        width: 1200,
        height: 630,
      }
    )
  } catch (e) {
    console.log(\`\${e.message}\`)
    return new Response(\`Failed to generate the image\`, {
      status: 500,
    })
  }
}</code></pre>
<h3 id="file-based-metadata">File-based Metadata</h3>
<p>You can use <code>ImageResponse</code> in a <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image"><code>opengraph-image.tsx</code></a> file to generate Open Graph images at build time or dynamically at request time.</p>
<pre data-lang='tsx title="app/opengraph-image.tsx"'><code>import { ImageResponse } from 'next/og'

// Image metadata
export const alt = 'My site'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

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
        My site
      &lt;/div&gt;
    ),
    // ImageResponse options
    {
      // For convenience, we can re-use the exported opengraph-image
      // size config to also set the ImageResponse's width and height.
      ...size,
    }
  )
}</code></pre>
<h3 id="custom-fonts">Custom fonts</h3>
<p>You can use custom fonts in your <code>ImageResponse</code> by providing a <code>fonts</code> array in the options. The font doesn't depend on request data, so read it once at module scope. See <a href="#/docs/app/getting-started/caching#predictable-values">Predictable values</a>.</p>
<pre data-lang='tsx title="app/opengraph-image.tsx"'><code>import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// Image metadata
export const alt = 'My site'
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
      // ...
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
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v14.0.0</code></td>
<td><code>ImageResponse</code> moved from <code>next/server</code> to <code>next/og</code></td>
</tr>
<tr>
<td><code>v13.3.0</code></td>
<td><code>ImageResponse</code> can be imported from <code>next/server</code>.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>ImageResponse</code> introduced via <code>@vercel/og</code> package.</td>
</tr>
</tbody></table>
`
})
