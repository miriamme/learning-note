registerDocument("/docs/app/api-reference/config/next-config-js/images", {
  ko: `<p>다음을 사용하여 이미지를 최적화하려는 경우 다음을 사용하여 이미지를 최적화 할 수 있습니다.js 내장 이미지 최적화 API, 다음으로 <code>next.config.js</code>을 구성 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    loader: 'custom',
    loaderFile: './my/image/loader.js',
  },
}</code></pre>
<p>이 <code>loaderFile</code>은 다음의 루트와 관련된 파일에 대해 점해야 합니다.js 애플리케이션. 이 파일은 문자열을 반환하는 기본 함수를 내보내야하며 예를 들어:</p>
<pre data-lang='js title="my/image/loader.js"'><code>'use client'

export default function myImageLoader({ src, width, quality }) {
  return \`https://example.com/\${src}?w=\${width}&amp;q=\${quality || 75}\`
}</code></pre>
<p>또는, 다음 / 이미지의 각 인스턴스에 함수를 전달하기 위해 <a href="#/docs/app/api-reference/components/image#loader">loader prop</a>을 사용할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>기능을 수용하는 이미지 로더 파일을 사용자 정의, 제공된 기능을 직렬화하기 위해 <a href="#/docs/app/getting-started/server-and-client-components">클라이언트 컴포넌트</a>를 사용해야 합니다.</p>
</blockquote>
<p>내장 이미지 최적화 API 및 이미지 컴포넌트의 동작을 구성하는 방법에 대해 자세히 알아 보려면, 사용 가능한 옵션에 대한 이미지 구성 옵션을 참조하십시오. <a href="#/docs/app/api-reference/components/image">↗ Image Optimization API</a> <a href="#/docs/app/api-reference/components/image">↗ Image 컴포넌트</a> <a href="#/docs/app/api-reference/components/image#configuration-options">↗ Image Configuration Options</a></p>
<h2 id="example-loader-configuration">Loader Configuration 예제</h2>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#akamai">Akamai</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#aws-cloudfront">AWS CloudFront</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#cloudinary">Cloudinary</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#cloudflare">Cloudflare</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#contentful">Contentful</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#fastly">빠르게</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#gumlet">Gumlet</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#imageengine">ImageEngine</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#imgix">Imgix</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#pixelbin">PixelBin</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#sanity">Sanity</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#sirv">Sirv</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#supabase">Supabase</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#thumbor">Thumbor</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#imagekitio">Imagekit</a>에</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#nitrogen-aio">질소 AIO</a></li>
</ul>
<h3 id="akamai">Akamai</h3>
<pre data-lang="js"><code>// Docs: https://techdocs.akamai.com/ivm/reference/test-images-on-demand
export default function akamaiLoader({ src, width, quality }) {
  return \`https://example.com/\${src}?imwidth=\${width}\`
}</code></pre>
<h3 id="aws-cloudfront">AWS CloudFront</h3>
<pre data-lang="js"><code>// Docs: https://aws.amazon.com/developer/application-security-performance/articles/image-optimization
export default function cloudfrontLoader({ src, width, quality }) {
  const url = new URL(\`https://example.com\${src}\`)
  url.searchParams.set('format', 'auto')
  url.searchParams.set('width', width.toString())
  url.searchParams.set('quality', (quality || 75).toString())
  return url.href
}</code></pre>
<h3 id="cloudinary">Cloudinary</h3>
<pre data-lang="js"><code>// Demo: https://res.cloudinary.com/demo/image/upload/w_300,c_limit,q_auto/turtles.jpg
export default function cloudinaryLoader({ src, width, quality }) {
  const params = ['f_auto', 'c_limit', \`w_\${width}\`, \`q_\${quality || 'auto'}\`]
  return \`https://example.com/\${params.join(',')}\${src}\`
}</code></pre>
<h3 id="cloudflare">Cloudflare</h3>
<pre data-lang="js"><code>// Docs: https://developers.cloudflare.com/images/transform-images
export default function cloudflareLoader({ src, width, quality }) {
  const params = [\`width=\${width}\`, \`quality=\${quality || 75}\`, 'format=auto']
  return \`https://example.com/cdn-cgi/image/\${params.join(',')}/\${src}\`
}</code></pre>
<h3 id="contentful">Contentful</h3>
<pre data-lang="js"><code>// Docs: https://www.contentful.com/developers/docs/references/images-api/
export default function contentfulLoader({ src, width, quality }) {
  const url = new URL(\`https://example.com\${src}\`)
  url.searchParams.set('fm', 'webp')
  url.searchParams.set('w', width.toString())
  url.searchParams.set('q', (quality || 75).toString())
  return url.href
}</code></pre>
<h3 id="fastly">빠르게</h3>
<pre data-lang="js"><code>// Docs: https://developer.fastly.com/reference/io/
export default function fastlyLoader({ src, width, quality }) {
  const url = new URL(\`https://example.com\${src}\`)
  url.searchParams.set('auto', 'webp')
  url.searchParams.set('width', width.toString())
  url.searchParams.set('quality', (quality || 75).toString())
  return url.href
}</code></pre>
<h3 id="gumlet">Gumlet</h3>
<pre data-lang="js"><code>// Docs: https://docs.gumlet.com/reference/image-transform-size
export default function gumletLoader({ src, width, quality }) {
  const url = new URL(\`https://example.com\${src}\`)
  url.searchParams.set('format', 'auto')
  url.searchParams.set('w', width.toString())
  url.searchParams.set('q', (quality || 75).toString())
  return url.href
}</code></pre>
<h3 id="imageengine">ImageEngine</h3>
<pre data-lang="js"><code>// Docs: https://support.imageengine.io/hc/en-us/articles/360058880672-Directives
export default function imageengineLoader({ src, width, quality }) {
  const compression = 100 - (quality || 50)
  const params = [\`w_\${width}\`, \`cmpr_\${compression}\`]
  return \`https://example.com\${src}?imgeng=/\${params.join('/')}\`
}</code></pre>
<h3 id="imgix">Imgix</h3>
<pre data-lang="js"><code>// Demo: https://static.imgix.net/daisy.png?format=auto&amp;fit=max&amp;w=300
export default function imgixLoader({ src, width, quality }) {
  const url = new URL(\`https://example.com\${src}\`)
  const params = url.searchParams
  params.set('auto', params.getAll('auto').join(',') || 'format')
  params.set('fit', params.get('fit') || 'max')
  params.set('w', params.get('w') || width.toString())
  params.set('q', (quality || 50).toString())
  return url.href
}</code></pre>
<h3 id="pixelbin">PixelBin</h3>
<pre data-lang="js"><code>// Doc (Resize): https://www.pixelbin.io/docs/transformations/basic/resize/#width-w
// Doc (Optimise): https://www.pixelbin.io/docs/optimizations/quality/#image-quality-when-delivering
// Doc (Auto Format Delivery): https://www.pixelbin.io/docs/optimizations/format/#automatic-format-selection-with-f_auto-url-parameter
export default function pixelBinLoader({ src, width, quality }) {
  const name = '&lt;your-cloud-name&gt;'
  const opt = \`t.resize(w:\${width})~t.compress(q:\${quality || 75})\`
  return \`https://cdn.pixelbin.io/v2/\${name}/\${opt}/\${src}?f_auto=true\`
}</code></pre>
<h3 id="sanity">Sanity</h3>
<pre data-lang="js"><code>// Docs: https://www.sanity.io/docs/image-urls
export default function sanityLoader({ src, width, quality }) {
  const prj = 'zp7mbokg'
  const dataset = 'production'
  const url = new URL(\`https://cdn.sanity.io/images/\${prj}/\${dataset}\${src}\`)
  url.searchParams.set('auto', 'format')
  url.searchParams.set('fit', 'max')
  url.searchParams.set('w', width.toString())
  if (quality) {
    url.searchParams.set('q', quality.toString())
  }
  return url.href
}</code></pre>
<h3 id="sirv">Sirv</h3>
<pre data-lang="js"><code>// Docs: https://sirv.com/help/articles/dynamic-imaging/
export default function sirvLoader({ src, width, quality }) {
  const url = new URL(\`https://example.com\${src}\`)
  const params = url.searchParams
  params.set('format', params.getAll('format').join(',') || 'optimal')
  params.set('w', params.get('w') || width.toString())
  params.set('q', (quality || 85).toString())
  return url.href
}</code></pre>
<h3 id="supabase">Supabase</h3>
<pre data-lang="js"><code>// Docs: https://supabase.com/docs/guides/storage/image-transformations#nextjs-loader
export default function supabaseLoader({ src, width, quality }) {
  const url = new URL(\`https://example.com\${src}\`)
  url.searchParams.set('width', width.toString())
  url.searchParams.set('quality', (quality || 75).toString())
  return url.href
}</code></pre>
<h3 id="thumbor">Thumbor</h3>
<pre data-lang="js"><code>// Docs: https://thumbor.readthedocs.io/en/latest/
export default function thumborLoader({ src, width, quality }) {
  const params = [\`\${width}x0\`, \`filters:quality(\${quality || 75})\`]
  return \`https://example.com\${params.join('/')}\${src}\`
}</code></pre>
<h3 id="imagekitio">ImageKit.io</h3>
<pre data-lang="js"><code>// Docs: https://imagekit.io/docs/image-transformation
export default function imageKitLoader({ src, width, quality }) {
  const params = [\`w-\${width}\`, \`q-\${quality || 80}\`]
  return \`https://ik.imagekit.io/your_imagekit_id/\${src}?tr=\${params.join(',')}\`
}</code></pre>
<h3 id="nitrogen-aio">질소 AIO</h3>
<pre data-lang="js"><code>// Docs: https://docs.n7.io/aio/intergrations/
export default function aioLoader({ src, width, quality }) {
  const url = new URL(src, window.location.href)
  const params = url.searchParams
  const aioParams = params.getAll('aio')
  aioParams.push(\`w-\${width}\`)
  if (quality) {
    aioParams.push(\`q-\${quality.toString()}\`)
  }
  params.set('aio', aioParams.join(';'))
  return url.href
}</code></pre>
`,
  en: `<p>If you want to use a cloud provider to optimize images instead of using the Next.js built-in Image Optimization API, you can configure <code>next.config.js</code> with the following:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    loader: 'custom',
    loaderFile: './my/image/loader.js',
  },
}</code></pre>
<p>This <code>loaderFile</code> must point to a file relative to the root of your Next.js application. The file must export a default function that returns a string, for example:</p>
<pre data-lang='js title="my/image/loader.js"'><code>'use client'

export default function myImageLoader({ src, width, quality }) {
  return \`https://example.com/\${src}?w=\${width}&amp;q=\${quality || 75}\`
}</code></pre>
<p>Alternatively, you can use the <a href="#/docs/app/api-reference/components/image#loader"><code>loader</code> prop</a> to pass the function to each instance of <code>next/image</code>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Customizing the image loader file, which accepts a function, requires using <a href="#/docs/app/getting-started/server-and-client-components">Client Components</a> to serialize the provided function.</p>
</blockquote>
<p>To learn more about configuring the behavior of the built-in <a href="#/docs/app/api-reference/components/image">Image Optimization API</a> and the <a href="#/docs/app/api-reference/components/image">Image Component</a>, see <a href="#/docs/app/api-reference/components/image#configuration-options">Image Configuration Options</a> for available options.</p>
<h2 id="example-loader-configuration">Example Loader Configuration</h2>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#akamai">Akamai</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#aws-cloudfront">AWS CloudFront</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#cloudinary">Cloudinary</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#cloudflare">Cloudflare</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#contentful">Contentful</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#fastly">Fastly</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#gumlet">Gumlet</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#imageengine">ImageEngine</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#imgix">Imgix</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#pixelbin">PixelBin</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#sanity">Sanity</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#sirv">Sirv</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#supabase">Supabase</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#thumbor">Thumbor</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#imagekitio">Imagekit</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#nitrogen-aio">Nitrogen AIO</a></li>
</ul>
<h3 id="akamai">Akamai</h3>
<pre data-lang="js"><code>// Docs: https://techdocs.akamai.com/ivm/reference/test-images-on-demand
export default function akamaiLoader({ src, width, quality }) {
  return \`https://example.com/\${src}?imwidth=\${width}\`
}</code></pre>
<h3 id="aws-cloudfront">AWS CloudFront</h3>
<pre data-lang="js"><code>// Docs: https://aws.amazon.com/developer/application-security-performance/articles/image-optimization
export default function cloudfrontLoader({ src, width, quality }) {
  const url = new URL(\`https://example.com\${src}\`)
  url.searchParams.set('format', 'auto')
  url.searchParams.set('width', width.toString())
  url.searchParams.set('quality', (quality || 75).toString())
  return url.href
}</code></pre>
<h3 id="cloudinary">Cloudinary</h3>
<pre data-lang="js"><code>// Demo: https://res.cloudinary.com/demo/image/upload/w_300,c_limit,q_auto/turtles.jpg
export default function cloudinaryLoader({ src, width, quality }) {
  const params = ['f_auto', 'c_limit', \`w_\${width}\`, \`q_\${quality || 'auto'}\`]
  return \`https://example.com/\${params.join(',')}\${src}\`
}</code></pre>
<h3 id="cloudflare">Cloudflare</h3>
<pre data-lang="js"><code>// Docs: https://developers.cloudflare.com/images/transform-images
export default function cloudflareLoader({ src, width, quality }) {
  const params = [\`width=\${width}\`, \`quality=\${quality || 75}\`, 'format=auto']
  return \`https://example.com/cdn-cgi/image/\${params.join(',')}/\${src}\`
}</code></pre>
<h3 id="contentful">Contentful</h3>
<pre data-lang="js"><code>// Docs: https://www.contentful.com/developers/docs/references/images-api/
export default function contentfulLoader({ src, width, quality }) {
  const url = new URL(\`https://example.com\${src}\`)
  url.searchParams.set('fm', 'webp')
  url.searchParams.set('w', width.toString())
  url.searchParams.set('q', (quality || 75).toString())
  return url.href
}</code></pre>
<h3 id="fastly">Fastly</h3>
<pre data-lang="js"><code>// Docs: https://developer.fastly.com/reference/io/
export default function fastlyLoader({ src, width, quality }) {
  const url = new URL(\`https://example.com\${src}\`)
  url.searchParams.set('auto', 'webp')
  url.searchParams.set('width', width.toString())
  url.searchParams.set('quality', (quality || 75).toString())
  return url.href
}</code></pre>
<h3 id="gumlet">Gumlet</h3>
<pre data-lang="js"><code>// Docs: https://docs.gumlet.com/reference/image-transform-size
export default function gumletLoader({ src, width, quality }) {
  const url = new URL(\`https://example.com\${src}\`)
  url.searchParams.set('format', 'auto')
  url.searchParams.set('w', width.toString())
  url.searchParams.set('q', (quality || 75).toString())
  return url.href
}</code></pre>
<h3 id="imageengine">ImageEngine</h3>
<pre data-lang="js"><code>// Docs: https://support.imageengine.io/hc/en-us/articles/360058880672-Directives
export default function imageengineLoader({ src, width, quality }) {
  const compression = 100 - (quality || 50)
  const params = [\`w_\${width}\`, \`cmpr_\${compression}\`]
  return \`https://example.com\${src}?imgeng=/\${params.join('/')}\`
}</code></pre>
<h3 id="imgix">Imgix</h3>
<pre data-lang="js"><code>// Demo: https://static.imgix.net/daisy.png?format=auto&amp;fit=max&amp;w=300
export default function imgixLoader({ src, width, quality }) {
  const url = new URL(\`https://example.com\${src}\`)
  const params = url.searchParams
  params.set('auto', params.getAll('auto').join(',') || 'format')
  params.set('fit', params.get('fit') || 'max')
  params.set('w', params.get('w') || width.toString())
  params.set('q', (quality || 50).toString())
  return url.href
}</code></pre>
<h3 id="pixelbin">PixelBin</h3>
<pre data-lang="js"><code>// Doc (Resize): https://www.pixelbin.io/docs/transformations/basic/resize/#width-w
// Doc (Optimise): https://www.pixelbin.io/docs/optimizations/quality/#image-quality-when-delivering
// Doc (Auto Format Delivery): https://www.pixelbin.io/docs/optimizations/format/#automatic-format-selection-with-f_auto-url-parameter
export default function pixelBinLoader({ src, width, quality }) {
  const name = '&lt;your-cloud-name&gt;'
  const opt = \`t.resize(w:\${width})~t.compress(q:\${quality || 75})\`
  return \`https://cdn.pixelbin.io/v2/\${name}/\${opt}/\${src}?f_auto=true\`
}</code></pre>
<h3 id="sanity">Sanity</h3>
<pre data-lang="js"><code>// Docs: https://www.sanity.io/docs/image-urls
export default function sanityLoader({ src, width, quality }) {
  const prj = 'zp7mbokg'
  const dataset = 'production'
  const url = new URL(\`https://cdn.sanity.io/images/\${prj}/\${dataset}\${src}\`)
  url.searchParams.set('auto', 'format')
  url.searchParams.set('fit', 'max')
  url.searchParams.set('w', width.toString())
  if (quality) {
    url.searchParams.set('q', quality.toString())
  }
  return url.href
}</code></pre>
<h3 id="sirv">Sirv</h3>
<pre data-lang="js"><code>// Docs: https://sirv.com/help/articles/dynamic-imaging/
export default function sirvLoader({ src, width, quality }) {
  const url = new URL(\`https://example.com\${src}\`)
  const params = url.searchParams
  params.set('format', params.getAll('format').join(',') || 'optimal')
  params.set('w', params.get('w') || width.toString())
  params.set('q', (quality || 85).toString())
  return url.href
}</code></pre>
<h3 id="supabase">Supabase</h3>
<pre data-lang="js"><code>// Docs: https://supabase.com/docs/guides/storage/image-transformations#nextjs-loader
export default function supabaseLoader({ src, width, quality }) {
  const url = new URL(\`https://example.com\${src}\`)
  url.searchParams.set('width', width.toString())
  url.searchParams.set('quality', (quality || 75).toString())
  return url.href
}</code></pre>
<h3 id="thumbor">Thumbor</h3>
<pre data-lang="js"><code>// Docs: https://thumbor.readthedocs.io/en/latest/
export default function thumborLoader({ src, width, quality }) {
  const params = [\`\${width}x0\`, \`filters:quality(\${quality || 75})\`]
  return \`https://example.com\${params.join('/')}\${src}\`
}</code></pre>
<h3 id="imagekitio">ImageKit.io</h3>
<pre data-lang="js"><code>// Docs: https://imagekit.io/docs/image-transformation
export default function imageKitLoader({ src, width, quality }) {
  const params = [\`w-\${width}\`, \`q-\${quality || 80}\`]
  return \`https://ik.imagekit.io/your_imagekit_id/\${src}?tr=\${params.join(',')}\`
}</code></pre>
<h3 id="nitrogen-aio">Nitrogen AIO</h3>
<pre data-lang="js"><code>// Docs: https://docs.n7.io/aio/intergrations/
export default function aioLoader({ src, width, quality }) {
  const url = new URL(src, window.location.href)
  const params = url.searchParams
  const aioParams = params.getAll('aio')
  aioParams.push(\`w-\${width}\`)
  if (quality) {
    aioParams.push(\`q-\${quality.toString()}\`)
  }
  params.set('aio', aioParams.join(';'))
  return url.href
}</code></pre>
`
})
