registerDocument("/docs/app/api-reference/file-conventions/metadata/app-icons", {
  ko: `<p><code>favicon</code>, <code>icon</code> 또는 <code>apple-icon</code> 파일 컨벤션을 사용하면 애플리케이션에 아이콘을 설정할 수 있습니다.</p>
<p>웹 브라우저 탭, 전화 홈 화면, 검색 엔진 결과와 같은 장소에 나타나는 앱 아이콘을 추가하는 데 유용합니다.</p>
<p>앱 아이콘을 설정하는 두 가지 방법이 있습니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#image-files-ico-jpg-png">이미지 파일 (.ico, .jpg, .png)을 사용하여</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#generate-icons-using-code-js-ts-tsx">아이콘을 생성하기 위해 코드 사용 (.js, .ts, .tsx)</a></li>
</ul>
<h2 id="image-files-ico-jpg-png">이미지 파일 (.ico, .jpg, .png)</h2>
<p><code>/app</code> 디렉터리 내 <code>favicon</code>, <code>icon</code>, 또는 <code>apple-icon</code> 이미지 파일을 배치하여 앱 아이콘을 설정하는 이미지 파일. <code>favicon</code> 이미지는 앱/의 최상위에만 위치할 수 있습니다.</p>
<p>Next.js는 파일을 평가하고 앱의 <code>&lt;head&gt;</code> 요소에 적합한 태그를 자동으로 추가합니다.</p>
<table>
<thead>
<tr>
<th>파일 협약</th>
<th>지원된 파일 형식</th>
<th>유효 위치</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#favicon"><code>favicon</code></a></td>
<td><code>.ico</code></td>
<td><code>app/</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#icon"><code>icon</code></a></td>
<td><code>.ico</code>, <code>.jpg</code>, <code>.jpeg</code>, <code>.png</code>, <code>.svg</code> 등</td>
<td><code>app/**/*</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#apple-icon"><code>apple-icon</code></a></td>
<td><code>.jpg</code>, <code>.jpeg</code>, <code>.png</code></td>
<td><code>app/**/*</code></td>
</tr>
</tbody></table>
<h3 id="favicon"><code>favicon</code></h3>
<p><code>favicon.ico</code> 이미지 파일을 루트 <code>/app</code> 경로 세그먼트에 추가합니다.</p>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="icon" href="/favicon.ico" sizes="any" /&gt;</code></pre>
<h3 id="icon"><code>icon</code></h3>
<p><code>icon.(ico|jpg|jpeg|png|svg)</code> 이미지 파일을 추가합니다.</p>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link
  rel="icon"
  href="/icon?&lt;generated&gt;"
  type="image/&lt;generated&gt;"
  sizes="&lt;generated&gt;"
/&gt;</code></pre>
<h3 id="apple-icon"><code>apple-icon</code></h3>
<p><code>apple-icon.(jpg|jpeg|png)</code> 이미지 파일을 추가합니다.</p>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link
  rel="apple-touch-icon"
  href="/apple-icon?&lt;generated&gt;"
  type="image/&lt;generated&gt;"
  sizes="&lt;generated&gt;"
/&gt;</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>파일명에 숫자 스프릭스를 추가하여 여러 아이콘을 설정할 수 있습니다. 예를 들어, <code>icon1.png</code>, <code>icon2.png</code> 등 수로 파일이 lexically 정렬됩니다.</li>
<li>Fav<a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#icon">icon</a>s는 루트 <code>/app</code> 세그먼트에서만 설정할 수 있습니다. 더 많은 과립이 필요한 경우 <code>icon</code>를 사용할 수 있습니다.</li>
<li><code>rel</code>, <code>href</code>, <code>type</code>, <code>sizes</code>와 같은 적합한 <code>&lt;link&gt;</code> 태그 및 속성은 평가 된 파일의 아이콘 <code>type</code> 및 메타 데이터에 의해 결정됩니다.</li>
<li>예를 들어, 32px <code>.png</code> 파일에 의해 <code>type="image/png"</code> 및 <code>sizes="32x32"</code> 속성이 있습니다.</li>
<li><code>sizes="any"</code>은 <code>.svg</code> 또는 파일의 이미지 크기가 결정되지 않을 때 아이콘에 추가됩니다. 이 favicon 핸드북에 대한 자세한 내용은 여기를 클릭하십시오. <a href="https://evilmartians.com/chronicles/how-to-favicon-in-2021-six-files-that-fit-most-needs">↗ favicon handbook</a></li>
</ul>
</blockquote>
<h2 id="generate-icons-using-code-js-ts-tsx">코드 (.js, .ts, .tsx)를 사용하여 아이콘 생성</h2>
<p>문학 이미지 파일을 사용하는 외에도, 코드를 사용하여 아이콘을 프로그래밍 할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#image-files-ico-jpg-png">↗ literal image files</a></p>
<p><code>icon</code> 또는 <code>apple-icon</code> 경로를 생성하여 앱 <code>icon</code>을 생성하여 기본을 출력합니다.</p>
<table>
<thead>
<tr>
<th>파일 협약</th>
<th>지원된 파일 형식</th>
</tr>
</thead>
<tbody><tr>
<td><code>icon</code></td>
<td><code>.js</code>, <code>.ts</code>, .tx의 경우</td>
</tr>
<tr>
<td><code>apple-icon</code></td>
<td><code>.js</code>, <code>.ts</code>, .tx의 경우</td>
</tr>
</tbody></table>
<p>아이콘을 생성하는 가장 쉬운 방법은 <a href="#/docs/app/api-reference/functions/image-response">ImageResponse</a> API를 <code>next/og</code>에서 사용하는 것입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/icon.tsx"'><code>import { ImageResponse } from 'next/og'

// Image metadata
export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'

// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      &lt;div
        style={{
          fontSize: 24,
          background: 'black',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
        }}
      &gt;
        A
      &lt;/div&gt;
    ),
    // ImageResponse options
    {
      // For convenience, we can re-use the exported icons size metadata
      // config to also set the ImageResponse's width and height.
      ...size,
    }
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/icon.js"'><code>import { ImageResponse } from 'next/og'

// Image metadata
export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'

// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      &lt;div
        style={{
          fontSize: 24,
          background: 'black',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
        }}
      &gt;
        A
      &lt;/div&gt;
    ),
    // ImageResponse options
    {
      // For convenience, we can re-use the exported icons size metadata
      // config to also set the ImageResponse's width and height.
      ...size,
    }
  )
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="icon" href="/icon?&lt;generated&gt;" type="image/png" sizes="32x32" /&gt;</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>기본적으로 생성된 아이콘은 요청시 API 또는 uncached 데이터를 사용하지 않는 한 (구조 시간 및 캐시에서 생성) 을 최적화합니다. <a href="#/docs/app/glossary#prerendering">↗ statically optimized</a> <a href="#/docs/app/glossary#request-time-apis">↗ Request-time API</a></li>
<li><a href="#/docs/app/api-reference/functions/generate-image-metadata">generateImageMetadata</a>을 사용하여 동일한 파일에서 여러 아이콘을 생성할 수 있습니다.</li>
<li>fav<a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#icon">icon</a> <code>icon</code>를 생성 할 수 없습니다. <code>icon</code> 또는 <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#favicon">favicon.ico</a> 파일을 대신 사용하십시오.</li>
<li>App 아이콘은 요청시 API 또는 동적 설정 옵션을 사용하지 않는 한 기본적으로 캐시 된 특수 경로 핸들러입니다. <a href="#/docs/app/glossary#request-time-apis">↗ Request-time API</a> <a href="#/docs/app/guides/caching-without-cache-components#dynamic">↗ dynamic config</a></li>
</ul>
</blockquote>
<h3 id="props">속성</h3>
<p>기본 내보내기 기능은 다음과 같은 props를받습니다.</p>
<h4 id="params-optional">(선택) <code>params</code></h4>
<p><code>icon</code> 또는 <code>apple-icon</code>에 루트 세그먼트에서 동적 경로 매개 변수 객체를 포함하는 객체에 대한 해결 약속은 위치에 배치됩니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic route parameters</a></p>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/functions/generate-image-metadata">generateImageMetadata</a>을 사용한다면, 함수는 <code>generateImageMetadata</code>에 의해 반환된 항목 중 하나에서 <code>id</code> 값에 대한 약속의 해결을 약속 <code>id</code> prop을 받게됩니다.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/[slug]/icon.tsx"'><code>export default async function Icon({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/[slug]/icon.js"'><code>export default async function Icon({ params }) {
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
<td><code>app/shop/icon.js</code></td>
<td><code>/shop</code></td>
<td><code>undefined</code></td>
</tr>
<tr>
<td><code>app/shop/[slug]/icon.js</code></td>
<td><code>/shop/1</code></td>
<td><code>Promise&lt;{ slug: '1' }&gt;</code></td>
</tr>
<tr>
<td><code>app/shop/[tag]/[item]/icon.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>Promise&lt;{ tag: '1', item: '2' }&gt;</code></td>
</tr>
</tbody></table>
<h3 id="returns">반환값</h3>
<p><code>Blob</code> | <code>ArrayBuffer</code> | <code>TypedArray</code> | <code>DataView</code> | <code>ReadableStream</code> | <code>Response</code>를 반환해야 합니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>ImageResponse</code> satisfies 이 반환 유형.</p>
</blockquote>
<h3 id="config-exports">Config 내보내기</h3>
<p><code>icon</code> 또는 <code>apple-icon</code> 경로에서 <code>size</code> 및 <code>contentType</code> 변수를 내보내기하여 <code>icon</code>의 메타데이터를 선택적으로 구성할 수 있습니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#size"><code>size</code></a></td>
<td><code>{ width: number; height: number }</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#contenttype"><code>contentType</code></a></td>
<td><code>string</code> - 이미지 MIME 유형 <a href="https://developer.mozilla.org/docs/Web/HTTP/Basics_of_HTTP/MIME_types#image_types">↗ image MIME type</a></td>
</tr>
</tbody></table>
<h4 id="size"><code>size</code></h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="icon.tsx | apple-icon.tsx"'><code>export const size = { width: 32, height: 32 }

export default function Icon() {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="icon.js | apple-icon.js"'><code>export const size = { width: 32, height: 32 }

export default function Icon() {}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="icon" sizes="32x32" /&gt;</code></pre>
<h4 id="contenttype"><code>contentType</code></h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="icon.tsx | apple-icon.tsx"'><code>export const contentType = 'image/png'

export default function Icon() {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="icon.js | apple-icon.js"'><code>export const contentType = 'image/png'

export default function Icon() {}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="icon" type="image/png" /&gt;</code></pre>
<h4 id="route-segment-config">라우트 세그먼트 설정</h4>
<p><code>icon</code> 및 <code>apple-icon</code>는 페이지와 레이아웃과 같은 경로 세그먼트 구성 옵션을 사용할 수 있는 <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>를 전문으로합니다. <a href="#/docs/app/api-reference/file-conventions/route-segment-config">↗ route segment configuration</a></p>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="using-an-icon-in-a-catch-all-segment">catch-all 세그먼트의 아이콘을 사용하여</h3>
<p><code>icon</code> 및 <code>apple-icon</code> 파일은 캐치 (<code>[...slug]</code>) 또는 옵션 캐치 (<code>[[...slug]]</code>) 세그먼트 내부에 배치 할 수 없습니다. 캐치 모든 세그먼트는 경로의 마지막 세그먼트가되어야하므로 <code>/docs/[...slug]/icon</code>와 같은 <code>icon</code> 경로는 일치 할 수 없습니다. Next.js는 이러한 파일에 대한 오류를 보여줍니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#catch-all-segments">↗ catch-all</a> <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#optional-catch-all-segments">↗ optional catch-all</a></p>
<p>대신, 캐치 모든 세그먼트의 외부 부모 세그먼트에 아이콘을 배치하거나 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>에서 봉사하고 <a href="#/docs/app/api-reference/functions/generate-metadata#icons">generateMetadata</a>의 <code>icons</code> 필드에 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#using-an-image-in-a-catch-all-segment">opengraph-image docs</a>는 Open Graph 이미지에 대한 동일한 패턴을 보여줍니다.</p>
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
<td><code>favicon</code> <code>icon</code> 및 <code>apple-icon</code> 도입</td>
</tr>
</tbody></table>
`,
  en: `<p>The <code>favicon</code>, <code>icon</code>, or <code>apple-icon</code> file conventions allow you to set icons for your application.</p>
<p>They are useful for adding app icons that appear in places like web browser tabs, phone home screens, and search engine results.</p>
<p>There are two ways to set app icons:</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#image-files-ico-jpg-png">Using image files (.ico, .jpg, .png)</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#generate-icons-using-code-js-ts-tsx">Using code to generate an icon (.js, .ts, .tsx)</a></li>
</ul>
<h2 id="image-files-ico-jpg-png">Image files (.ico, .jpg, .png)</h2>
<p>Use an image file to set an app icon by placing a <code>favicon</code>, <code>icon</code>, or <code>apple-icon</code> image file within your <code>/app</code> directory.
The <code>favicon</code> image can only be located in the top level of <code>app/</code>.</p>
<p>Next.js will evaluate the file and automatically add the appropriate tags to your app's <code>&lt;head&gt;</code> element.</p>
<table>
<thead>
<tr>
<th>File convention</th>
<th>Supported file types</th>
<th>Valid locations</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#favicon"><code>favicon</code></a></td>
<td><code>.ico</code></td>
<td><code>app/</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#icon"><code>icon</code></a></td>
<td><code>.ico</code>, <code>.jpg</code>, <code>.jpeg</code>, <code>.png</code>, <code>.svg</code></td>
<td><code>app/**/*</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#apple-icon"><code>apple-icon</code></a></td>
<td><code>.jpg</code>, <code>.jpeg</code>, <code>.png</code></td>
<td><code>app/**/*</code></td>
</tr>
</tbody></table>
<h3 id="favicon"><code>favicon</code></h3>
<p>Add a <code>favicon.ico</code> image file to the root <code>/app</code> route segment.</p>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="icon" href="/favicon.ico" sizes="any" /&gt;</code></pre>
<h3 id="icon"><code>icon</code></h3>
<p>Add an <code>icon.(ico|jpg|jpeg|png|svg)</code> image file.</p>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link
  rel="icon"
  href="/icon?&lt;generated&gt;"
  type="image/&lt;generated&gt;"
  sizes="&lt;generated&gt;"
/&gt;</code></pre>
<h3 id="apple-icon"><code>apple-icon</code></h3>
<p>Add an <code>apple-icon.(jpg|jpeg|png)</code> image file.</p>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link
  rel="apple-touch-icon"
  href="/apple-icon?&lt;generated&gt;"
  type="image/&lt;generated&gt;"
  sizes="&lt;generated&gt;"
/&gt;</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>You can set multiple icons by adding a number suffix to the file name. For example, <code>icon1.png</code>, <code>icon2.png</code>, etc. Numbered files will sort lexically.</li>
<li>Favicons can only be set in the root <code>/app</code> segment. If you need more granularity, you can use <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#icon"><code>icon</code></a>.</li>
<li>The appropriate <code>&lt;link&gt;</code> tags and attributes such as <code>rel</code>, <code>href</code>, <code>type</code>, and <code>sizes</code> are determined by the icon type and metadata of the evaluated file.</li>
<li>For example, a 32 by 32px <code>.png</code> file will have <code>type="image/png"</code> and <code>sizes="32x32"</code> attributes.</li>
<li><code>sizes="any"</code> is added to icons when the extension is <code>.svg</code> or the image size of the file is not determined. More details in this <a href="https://evilmartians.com/chronicles/how-to-favicon-in-2021-six-files-that-fit-most-needs">favicon handbook</a>.</li>
</ul>
</blockquote>
<h2 id="generate-icons-using-code-js-ts-tsx">Generate icons using code (.js, .ts, .tsx)</h2>
<p>In addition to using <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#image-files-ico-jpg-png">literal image files</a>, you can programmatically <strong>generate</strong> icons using code.</p>
<p>Generate an app icon by creating an <code>icon</code> or <code>apple-icon</code> route that default exports a function.</p>
<table>
<thead>
<tr>
<th>File convention</th>
<th>Supported file types</th>
</tr>
</thead>
<tbody><tr>
<td><code>icon</code></td>
<td><code>.js</code>, <code>.ts</code>, <code>.tsx</code></td>
</tr>
<tr>
<td><code>apple-icon</code></td>
<td><code>.js</code>, <code>.ts</code>, <code>.tsx</code></td>
</tr>
</tbody></table>
<p>The easiest way to generate an icon is to use the <a href="#/docs/app/api-reference/functions/image-response"><code>ImageResponse</code></a> API from <code>next/og</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/icon.tsx"'><code>import { ImageResponse } from 'next/og'

// Image metadata
export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'

// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      &lt;div
        style={{
          fontSize: 24,
          background: 'black',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
        }}
      &gt;
        A
      &lt;/div&gt;
    ),
    // ImageResponse options
    {
      // For convenience, we can re-use the exported icons size metadata
      // config to also set the ImageResponse's width and height.
      ...size,
    }
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/icon.js"'><code>import { ImageResponse } from 'next/og'

// Image metadata
export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'

// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      &lt;div
        style={{
          fontSize: 24,
          background: 'black',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
        }}
      &gt;
        A
      &lt;/div&gt;
    ),
    // ImageResponse options
    {
      // For convenience, we can re-use the exported icons size metadata
      // config to also set the ImageResponse's width and height.
      ...size,
    }
  )
}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="icon" href="/icon?&lt;generated&gt;" type="image/png" sizes="32x32" /&gt;</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>By default, generated icons are <a href="#/docs/app/glossary#prerendering"><strong>statically optimized</strong></a> (generated at build time and cached) unless they use <a href="#/docs/app/glossary#request-time-apis">Request-time APIs</a> or uncached data.</li>
<li>You can generate multiple icons in the same file using <a href="#/docs/app/api-reference/functions/generate-image-metadata"><code>generateImageMetadata</code></a>.</li>
<li>You cannot generate a <code>favicon</code> icon. Use <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#icon"><code>icon</code></a> or a <a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#favicon">favicon.ico</a> file instead.</li>
<li>App icons are special Route Handlers that are cached by default unless they use a <a href="#/docs/app/glossary#request-time-apis">Request-time API</a> or <a href="#/docs/app/guides/caching-without-cache-components#dynamic">dynamic config</a> option.</li>
</ul>
</blockquote>
<h3 id="props">Props</h3>
<p>The default export function receives the following props:</p>
<h4 id="params-optional"><code>params</code> (optional)</h4>
<p>A promise that resolves to an object containing the <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic route parameters</a> object from the root segment down to the segment <code>icon</code> or <code>apple-icon</code> is colocated in.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you use <a href="#/docs/app/api-reference/functions/generate-image-metadata"><code>generateImageMetadata</code></a>, the function will also receive an <code>id</code> prop that is a promise resolving to the <code>id</code> value from one of the items returned by <code>generateImageMetadata</code>.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/[slug]/icon.tsx"'><code>export default async function Icon({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/[slug]/icon.js"'><code>export default async function Icon({ params }) {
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
<td><code>app/shop/icon.js</code></td>
<td><code>/shop</code></td>
<td><code>undefined</code></td>
</tr>
<tr>
<td><code>app/shop/[slug]/icon.js</code></td>
<td><code>/shop/1</code></td>
<td><code>Promise&lt;{ slug: '1' }&gt;</code></td>
</tr>
<tr>
<td><code>app/shop/[tag]/[item]/icon.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>Promise&lt;{ tag: '1', item: '2' }&gt;</code></td>
</tr>
</tbody></table>
<h3 id="returns">Returns</h3>
<p>The default export function should return a <code>Blob</code> | <code>ArrayBuffer</code> | <code>TypedArray</code> | <code>DataView</code> | <code>ReadableStream</code> | <code>Response</code>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>ImageResponse</code> satisfies this return type.</p>
</blockquote>
<h3 id="config-exports">Config exports</h3>
<p>You can optionally configure the icon's metadata by exporting <code>size</code> and <code>contentType</code> variables from the <code>icon</code> or <code>apple-icon</code> route.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#size"><code>size</code></a></td>
<td><code>{ width: number; height: number }</code></td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/file-conventions/metadata/app-icons#contenttype"><code>contentType</code></a></td>
<td><code>string</code> - <a href="https://developer.mozilla.org/docs/Web/HTTP/Basics_of_HTTP/MIME_types#image_types">image MIME type</a></td>
</tr>
</tbody></table>
<h4 id="size"><code>size</code></h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="icon.tsx | apple-icon.tsx"'><code>export const size = { width: 32, height: 32 }

export default function Icon() {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="icon.js | apple-icon.js"'><code>export const size = { width: 32, height: 32 }

export default function Icon() {}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="icon" sizes="32x32" /&gt;</code></pre>
<h4 id="contenttype"><code>contentType</code></h4>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="icon.tsx | apple-icon.tsx"'><code>export const contentType = 'image/png'

export default function Icon() {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="icon.js | apple-icon.js"'><code>export const contentType = 'image/png'

export default function Icon() {}</code></pre>
<pre data-lang='html title="&lt;head&gt; output"'><code>&lt;link rel="icon" type="image/png" /&gt;</code></pre>
<h4 id="route-segment-config">Route Segment Config</h4>
<p><code>icon</code> and <code>apple-icon</code> are specialized <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> that can use the same <a href="#/docs/app/api-reference/file-conventions/route-segment-config">route segment configuration</a> options as Pages and Layouts.</p>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="using-an-icon-in-a-catch-all-segment">Using an icon in a catch-all segment</h3>
<p><code>icon</code> and <code>apple-icon</code> files can't be placed inside a <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#catch-all-segments">catch-all</a> (<code>[...slug]</code>) or <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#optional-catch-all-segments">optional catch-all</a> (<code>[[...slug]]</code>) segment. A catch-all segment must be the last segment of a route, so an icon route such as <code>/docs/[...slug]/icon</code> can never be matched. Next.js reports an error for these files.</p>
<p>Instead, place the icon in a parent segment outside of the catch-all segment, or serve it from a <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a> and reference it with the <code>icons</code> field in <a href="#/docs/app/api-reference/functions/generate-metadata#icons"><code>generateMetadata</code></a>. The <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image#using-an-image-in-a-catch-all-segment"><code>opengraph-image</code> docs</a> show the same pattern for Open Graph images.</p>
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
<td><code>favicon</code> <code>icon</code> and <code>apple-icon</code> introduced</td>
</tr>
</tbody></table>
`
})
