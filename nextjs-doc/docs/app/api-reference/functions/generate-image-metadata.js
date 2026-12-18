registerDocument("/docs/app/api-reference/functions/generate-image-metadata", {
  ko: `<p><code>generateImageMetadata</code>을 사용하여 다른 버전의 이미지를 생성하거나 여러 이미지를 한 경로 세그먼트로 돌려보낼 수 있습니다. 아이콘과 같은 하드 코딩 메타데이터 값을 피할 때 유용합니다.</p>
<h2 id="parameters">매개변수</h2>
<p><code>generateImageMetadata</code> 기능은 다음과 같은 매개 변수를 허용합니다.</p>
<h4 id="params-optional">(선택) <code>params</code></h4>
<p>세그먼트 <code>generateImageMetadata</code>에 아래로 루트 세그먼트에서 동적 경로 매개 변수 객체를 포함하는 객체는 호출됩니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic route parameters</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="icon.tsx"'><code>export function generateImageMetadata({
  params,
}: {
  params: { slug: string }
}) {
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="icon.js"'><code>export function generateImageMetadata({ params }) {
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
<td><code>{ slug: '1' }</code></td>
</tr>
<tr>
<td><code>app/shop/[tag]/[item]/icon.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>{ tag: '1', item: '2' }</code></td>
</tr>
</tbody></table>
<h2 id="returns">반환값</h2>
<p><code>generateImageMetadata</code> 함수는 <code>alt</code> 및 <code>size</code>와 같은 이미지의 메타데이터를 포함하는 객체의 <code>array</code>를 반환해야 합니다. 또한 각 항목에는 이미지 생성 기능의 props에 약속된 <code>id</code> 값을 포함해야 합니다.</p>
<table>
<thead>
<tr>
<th>Image Metadata 개체</th>
<th>타입</th>
</tr>
</thead>
<tbody><tr>
<td><code>id</code></td>
<td><code>string</code> (필수)</td>
</tr>
<tr>
<td><code>alt</code></td>
<td><code>string</code></td>
</tr>
<tr>
<td><code>size</code></td>
<td><code>{ width: number; height: number }</code></td>
</tr>
<tr>
<td><code>contentType</code></td>
<td><code>string</code></td>
</tr>
</tbody></table>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="icon.tsx"'><code>import { ImageResponse } from 'next/og'

export function generateImageMetadata() {
  return [
    {
      contentType: 'image/png',
      size: { width: 48, height: 48 },
      id: 'small',
    },
    {
      contentType: 'image/png',
      size: { width: 72, height: 72 },
      id: 'medium',
    },
  ]
}

export default async function Icon({ id }: { id: Promise&lt;string | number&gt; }) {
  const iconId = await id
  return new ImageResponse(
    (
      &lt;div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 88,
          background: '#000',
          color: '#fafafa',
        }}
      &gt;
        Icon {iconId}
      &lt;/div&gt;
    )
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="icon.js"'><code>import { ImageResponse } from 'next/og'

export function generateImageMetadata() {
  return [
    {
      contentType: 'image/png',
      size: { width: 48, height: 48 },
      id: 'small',
    },
    {
      contentType: 'image/png',
      size: { width: 72, height: 72 },
      id: 'medium',
    },
  ]
}

export default async function Icon({ id }) {
  const iconId = await id
  return new ImageResponse(
    (
      &lt;div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 88,
          background: '#000',
          color: '#fafafa',
        }}
      &gt;
        Icon {iconId}
      &lt;/div&gt;
    )
  )
}</code></pre>
<h2 id="image-generation-function-props">이미지 생성 기능 props</h2>
<p><code>generateImageMetadata</code>을 사용할 때, 기본 내보내기 이미지 생성 기능은 다음과 같은 props를받습니다.</p>
<h4 id="id"><code>id</code></h4>
<p><code>generateImageMetadata</code>가 반환된 항목 중 하나에서 <code>id</code> 값으로 해결하는 약속. <code>id</code>은 <code>generateImageMetadata</code>에서 반환된 것에 따라 <code>string</code> 또는 <code>number</code>가 될 것입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="icon.tsx"'><code>export default async function Icon({ id }: { id: Promise&lt;string | number&gt; }) {
  const iconId = await id
  // Use iconId to generate the image
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="icon.js"'><code>export default async function Icon({ id }) {
  const iconId = await id
  // Use iconId to generate the image
}</code></pre>
<h4 id="params-optional-1">(선택) <code>params</code></h4>
<p>동적인 루트 매개 변수를 포함하는 객체에 해결하는 것은 이미지가 확립되어 있는 부분입니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic route parameters</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="icon.tsx"'><code>export default async function Icon({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  // Use slug to generate the image
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="icon.js"'><code>export default async function Icon({ params }) {
  const { slug } = await params
  // Use slug to generate the image
}</code></pre>
<h3 id="examples">예제</h3>
<h4 id="using-external-data">외부 데이터를 사용하여</h4>
<p>이 예제는 <code>params</code> 객체와 외부 데이터를 사용하여 경로 세그먼트에 여러 개의 Open Graph 이미지를 생성합니다. <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">↗ Open Graph images</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/opengraph-image.tsx"'><code>import { ImageResponse } from 'next/og'
import { getCaptionForImage, getOGImages } from '@/app/utils/images'

export async function generateImageMetadata({
  params,
}: {
  params: { id: string }
}) {
  const images = await getOGImages(params.id)

  return images.map((image, idx) =&gt; ({
    id: idx,
    size: { width: 1200, height: 600 },
    alt: image.text,
    contentType: 'image/png',
  }))
}

export default async function Image({
  params,
  id,
}: {
  params: Promise&lt;{ id: string }&gt;
  id: Promise&lt;number&gt;
}) {
  const productId = (await params).id
  const imageId = await id
  const text = await getCaptionForImage(productId, imageId)

  return new ImageResponse(
    (
      &lt;div
        style={
          {
            // ...
          }
        }
      &gt;
        {text}
      &lt;/div&gt;
    )
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/opengraph-image.js"'><code>import { ImageResponse } from 'next/og'
import { getCaptionForImage, getOGImages } from '@/app/utils/images'

export async function generateImageMetadata({ params }) {
  const images = await getOGImages(params.id)

  return images.map((image, idx) =&gt; ({
    id: idx,
    size: { width: 1200, height: 600 },
    alt: image.text,
    contentType: 'image/png',
  }))
}

export default async function Image({ params, id }) {
  const productId = (await params).id
  const imageId = await id
  const text = await getCaptionForImage(productId, imageId)

  return new ImageResponse(
    (
      &lt;div
        style={
          {
            // ...
          }
        }
      &gt;
        {text}
      &lt;/div&gt;
    )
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
<td><code>v16.0.0</code></td>
<td><code>id</code>는 이미지 생성 기능에 전달된 이제 <code>string</code> 또는 <code>number</code>에 해결하는 약속입니다.</td>
</tr>
<tr>
<td><code>v16.0.0</code></td>
<td><code>params</code>는 이미지 생성 기능에 전달된 이제 객체에 해결하는 약속입니다.</td>
</tr>
<tr>
<td><code>v13.3.0</code></td>
<td><code>generateImageMetadata</code> 소개.</td>
</tr>
</tbody></table>
<h2 id="next-steps">다음 단계</h2>
<p>Metadata API 옵션 보기.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata">Metadata Files</a>: 메타데이터 파일 형식의 API 문서.</li>
</ul>
`,
  en: `<p>You can use <code>generateImageMetadata</code> to generate different versions of one image or return multiple images for one route segment. This is useful for when you want to avoid hard-coding metadata values, such as for icons.</p>
<h2 id="parameters">Parameters</h2>
<p><code>generateImageMetadata</code> function accepts the following parameters:</p>
<h4 id="params-optional"><code>params</code> (optional)</h4>
<p>An object containing the <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic route parameters</a> object from the root segment down to the segment <code>generateImageMetadata</code> is called from.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="icon.tsx"'><code>export function generateImageMetadata({
  params,
}: {
  params: { slug: string }
}) {
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="icon.js"'><code>export function generateImageMetadata({ params }) {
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
<td><code>{ slug: '1' }</code></td>
</tr>
<tr>
<td><code>app/shop/[tag]/[item]/icon.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>{ tag: '1', item: '2' }</code></td>
</tr>
</tbody></table>
<h2 id="returns">Returns</h2>
<p>The <code>generateImageMetadata</code> function should return an <code>array</code> of objects containing the image's metadata such as <code>alt</code> and <code>size</code>. In addition, each item <strong>must</strong> include an <code>id</code> value which will be passed as a promise to the props of the image generating function.</p>
<table>
<thead>
<tr>
<th>Image Metadata Object</th>
<th>Type</th>
</tr>
</thead>
<tbody><tr>
<td><code>id</code></td>
<td><code>string</code> (required)</td>
</tr>
<tr>
<td><code>alt</code></td>
<td><code>string</code></td>
</tr>
<tr>
<td><code>size</code></td>
<td><code>{ width: number; height: number }</code></td>
</tr>
<tr>
<td><code>contentType</code></td>
<td><code>string</code></td>
</tr>
</tbody></table>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="icon.tsx"'><code>import { ImageResponse } from 'next/og'

export function generateImageMetadata() {
  return [
    {
      contentType: 'image/png',
      size: { width: 48, height: 48 },
      id: 'small',
    },
    {
      contentType: 'image/png',
      size: { width: 72, height: 72 },
      id: 'medium',
    },
  ]
}

export default async function Icon({ id }: { id: Promise&lt;string | number&gt; }) {
  const iconId = await id
  return new ImageResponse(
    (
      &lt;div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 88,
          background: '#000',
          color: '#fafafa',
        }}
      &gt;
        Icon {iconId}
      &lt;/div&gt;
    )
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="icon.js"'><code>import { ImageResponse } from 'next/og'

export function generateImageMetadata() {
  return [
    {
      contentType: 'image/png',
      size: { width: 48, height: 48 },
      id: 'small',
    },
    {
      contentType: 'image/png',
      size: { width: 72, height: 72 },
      id: 'medium',
    },
  ]
}

export default async function Icon({ id }) {
  const iconId = await id
  return new ImageResponse(
    (
      &lt;div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 88,
          background: '#000',
          color: '#fafafa',
        }}
      &gt;
        Icon {iconId}
      &lt;/div&gt;
    )
  )
}</code></pre>
<h2 id="image-generation-function-props">Image generation function props</h2>
<p>When using <code>generateImageMetadata</code>, the default export image generation function receives the following props:</p>
<h4 id="id"><code>id</code></h4>
<p>A promise that resolves to the <code>id</code> value from one of the items returned by <code>generateImageMetadata</code>. The <code>id</code> will be a <code>string</code> or <code>number</code> depending on what was returned from <code>generateImageMetadata</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="icon.tsx"'><code>export default async function Icon({ id }: { id: Promise&lt;string | number&gt; }) {
  const iconId = await id
  // Use iconId to generate the image
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="icon.js"'><code>export default async function Icon({ id }) {
  const iconId = await id
  // Use iconId to generate the image
}</code></pre>
<h4 id="params-optional-1"><code>params</code> (optional)</h4>
<p>A promise that resolves to an object containing the <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic route parameters</a> from the root segment down to the segment the image is colocated in.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="icon.tsx"'><code>export default async function Icon({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  // Use slug to generate the image
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="icon.js"'><code>export default async function Icon({ params }) {
  const { slug } = await params
  // Use slug to generate the image
}</code></pre>
<h3 id="examples">Examples</h3>
<h4 id="using-external-data">Using external data</h4>
<p>This example uses the <code>params</code> object and external data to generate multiple <a href="#/docs/app/api-reference/file-conventions/metadata/opengraph-image">Open Graph images</a> for a route segment.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/products/[id]/opengraph-image.tsx"'><code>import { ImageResponse } from 'next/og'
import { getCaptionForImage, getOGImages } from '@/app/utils/images'

export async function generateImageMetadata({
  params,
}: {
  params: { id: string }
}) {
  const images = await getOGImages(params.id)

  return images.map((image, idx) =&gt; ({
    id: idx,
    size: { width: 1200, height: 600 },
    alt: image.text,
    contentType: 'image/png',
  }))
}

export default async function Image({
  params,
  id,
}: {
  params: Promise&lt;{ id: string }&gt;
  id: Promise&lt;number&gt;
}) {
  const productId = (await params).id
  const imageId = await id
  const text = await getCaptionForImage(productId, imageId)

  return new ImageResponse(
    (
      &lt;div
        style={
          {
            // ...
          }
        }
      &gt;
        {text}
      &lt;/div&gt;
    )
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/products/[id]/opengraph-image.js"'><code>import { ImageResponse } from 'next/og'
import { getCaptionForImage, getOGImages } from '@/app/utils/images'

export async function generateImageMetadata({ params }) {
  const images = await getOGImages(params.id)

  return images.map((image, idx) =&gt; ({
    id: idx,
    size: { width: 1200, height: 600 },
    alt: image.text,
    contentType: 'image/png',
  }))
}

export default async function Image({ params, id }) {
  const productId = (await params).id
  const imageId = await id
  const text = await getCaptionForImage(productId, imageId)

  return new ImageResponse(
    (
      &lt;div
        style={
          {
            // ...
          }
        }
      &gt;
        {text}
      &lt;/div&gt;
    )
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
<td><code>v16.0.0</code></td>
<td><code>id</code> passed to the Image generation function is now a promise that resolves to <code>string</code> or <code>number</code></td>
</tr>
<tr>
<td><code>v16.0.0</code></td>
<td><code>params</code> passed to the Image generation function is now a promise that resolves to an object</td>
</tr>
<tr>
<td><code>v13.3.0</code></td>
<td><code>generateImageMetadata</code> introduced.</td>
</tr>
</tbody></table>
<h2 id="next-steps">Next Steps</h2>
<p>View all the Metadata API options.</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/metadata">Metadata Files</a>: API documentation for the metadata file conventions.</li>
</ul>
`
})
