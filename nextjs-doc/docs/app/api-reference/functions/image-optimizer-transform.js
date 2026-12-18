registerDocument("/docs/app/api-reference/functions/image-optimizer-transform", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>next/experimental/image-optimizer-transform</code> 모듈은 독립 Node.js 모듈로 Next.js <a href="#/docs/app/api-reference/components/image">Image Optimization</a>의 변환 단계에 작은 의존성 그래프가 있으므로 이미지 재구성 및 형식 변환 (정밀히 전원)을 주요 서버 프로세스 밖에 실행할 수 있습니다. <a href="https://sharp.pixelplumbing.com/">↗ sharp</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={1,3} title="optimize.ts"'><code>import { imageOptimizerTransform } from 'next/experimental/image-optimizer-transform'

const result = await imageOptimizerTransform(
  {
    buffer: upstreamBuffer, // Buffer of the source image
    contentType: null,
    cacheControl: 'public, max-age=120',
    etag: 'source-etag',
  },
  { href: '/me.png', width: 64, quality: 75, mimeType: 'image/webp' },
  { minimumCacheTTL: 60 }
)
// result.contentType === 'image/webp'</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={1,3} title="optimize.js"'><code>import { imageOptimizerTransform } from 'next/experimental/image-optimizer-transform'

const result = await imageOptimizerTransform(
  {
    buffer: upstreamBuffer, // Buffer of the source image
    contentType: null,
    cacheControl: 'public, max-age=120',
    etag: 'source-etag',
  },
  { href: '/me.png', width: 64, quality: 75, mimeType: 'image/webp' },
  { minimumCacheTTL: 60 }
)
// result.contentType === 'image/webp'</code></pre>
<h2 id="reference">레퍼런스</h2>
<h3 id="imageoptimizertransform">imageOptimizerTransform</h3>
<pre data-lang="ts"><code>async function imageOptimizerTransform(
  imageUpstream: ImageUpstream,
  paramsResult: ImageOptimizerTransformParams,
  opts?: ImageOptimizerTransformOptions
): Promise&lt;ImageOptimizerResult&gt;</code></pre>
<p>상류 이미지를 검증하고 날카로운 <code>@next/safe-image-optimization</code>로 최적화하고, 캐싱 메타데이터로 결과를 반환합니다.</p>
<h4 id="imageupstream">imageUpstream</h4>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>buffer</code></td>
<td><code>Buffer</code></td>
<td>소스 이미지 바이트.</td>
</tr>
<tr>
<td><code>contentType</code></td>
<td><code>string | null | undefined</code></td>
<td>내용 유형은 상류를 보고했습니다. 믿을 수 없습니다; 유형은 완충기에서 검출됩니다.</td>
</tr>
<tr>
<td><code>cacheControl</code></td>
<td><code>string | null | undefined</code></td>
<td>업스트림 <code>Cache-Control</code> 헤더. <code>maxAge</code>를 컴파일하는 데 사용됩니다.</td>
</tr>
<tr>
<td><code>etag</code></td>
<td><code>string</code></td>
<td>업스트림 에그. <code>upstreamEtag</code>로 돌아와 최적화가 건너 뛰는 경우 <code>etag</code>로 돌아갑니다.</td>
</tr>
</tbody></table>
<h4 id="paramsresult">paramsResult</h4>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>href</code></td>
<td><code>string</code></td>
<td>이미지의 소스 URL. 로그 및 오류 메시지에서 사용됩니다.</td>
</tr>
<tr>
<td><code>width</code></td>
<td><code>number</code></td>
<td>픽셀의 대상 폭.</td>
</tr>
<tr>
<td><code>quality</code></td>
<td><code>number</code></td>
<td>대상 품질, 1과 100 사이의 정수.</td>
</tr>
<tr>
<td><code>mimeType</code></td>
<td><code>string</code></td>
<td>요청된 출력 MIME 유형. 빈 문자열은 아무런 의미도 없다.</td>
</tr>
</tbody></table>
<h4 id="opts">옵션 정보</h4>
<p>모든 분야는 선택적입니다.</p>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>타입</th>
<th>기본값</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>dangerouslyAllowSVG</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>SVG 소스를 허용한다. <code>false</code> 때 SVG 소스는 <code>ImageError</code>를 던진다.</td>
</tr>
<tr>
<td><code>minimumCacheTTL</code></td>
<td><code>number</code></td>
<td><code>0</code></td>
<td>결과의 최소 <code>maxAge</code>, 초.</td>
</tr>
<tr>
<td><code>concurrency</code></td>
<td><code>number | null</code></td>
<td><code>undefined</code></td>
<td>날카로, 각 이미지에 사용되는 라이브러리 스레드 수. <code>safeImageOptimization</code>로, 평행으로 최적화된 이미지의 최대 수. 기본 값은 사용 가능한 CPU 코어에서 파생됩니다.</td>
</tr>
<tr>
<td><code>operationCache</code></td>
<td><code>boolean | null</code></td>
<td><code>undefined</code></td>
<td>libvips 동작 캐시를 활성화하거나 비활성화합니다. 불린이 없을 때, 날카로운의 기본값은 사용됩니다. 날카로운에 의해서만 사용됩니다.</td>
</tr>
<tr>
<td><code>maxInputPixels</code></td>
<td><code>number</code></td>
<td><code>undefined</code></td>
<td>소스 이미지의 최대 픽셀 수. omitted 때, <code>268402689</code>의 샤프의 기본값은 사용.</td>
</tr>
<tr>
<td><code>sequentialRead</code></td>
<td><code>boolean | null</code></td>
<td><code>undefined</code></td>
<td><a href="https://sharp.pixelplumbing.com/api-constructor/#new">sequentialRead</a>로 날카롭게 전달. 날카로운 것에 의해서만 사용해.</td>
</tr>
<tr>
<td><code>timeoutInSeconds</code></td>
<td><code>number</code></td>
<td><code>7</code></td>
<td>Per-image 처리 시간.</td>
</tr>
<tr>
<td><code>mozjpeg</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>mozjpeg로 JPEG 출력을 인코딩합니다. 훨씬 느리지만 작은 파일을 생성합니다.</td>
</tr>
<tr>
<td><code>safeImageOptimization</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>샤프 대신 <code>@next/safe-image-optimization</code>로 최적화합니다.</td>
</tr>
<tr>
<td><code>logger</code></td>
<td><code>object</code></td>
<td><code>undefined</code></td>
<td><code>error(...args)</code> 및 <code>warnOnce(message)</code>로 로그인합니다. omitted 때, 로깅이 발생하지 않습니다.</td>
</tr>
</tbody></table>
<p>이 이미지와 <code>experimental.imgOpt*</code> 옵션과는 동일하지만, <code>next.config.js</code>는 기본적으로 동일하지 않습니다. 예를 들어, Next.js는 image.minimumCacheTTL를 <code>14400</code>으로 기본으로 합니다. <code>safeImageOptimization</code>는 <code>experimental.imgOptSafeMode.nextImage</code>에 대응합니다. <a href="#/docs/app/api-reference/config/next-config-js/images">↗ images</a></p>
<p><code>safeImageOptimization</code>이 <code>true</code>일 때, WebP, PNG, JPEG 및 GIF 출력만 지원됩니다. 다른 출력 유형 요청은 <code>error</code> 세트로 업스트림 이미지를 반환합니다. <code>operationCache</code> 및 <code>sequentialRead</code>는 무시됩니다.</p>
<h4 id="returns">반환값</h4>
<p>다음 필드에 <code>Promise&lt;ImageOptimizerResult&gt;</code> :</p>
<table>
<thead>
<tr>
<th>(주)에이치</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>buffer</code></td>
<td><code>Buffer</code></td>
<td>최적화된 이미지 또는 최적화가 건너뛰거나 실패할 때 상류 이미지.</td>
</tr>
<tr>
<td><code>contentType</code></td>
<td><code>string</code></td>
<td><code>buffer</code>의 MIME 유형.</td>
</tr>
<tr>
<td><code>maxAge</code></td>
<td><code>number</code></td>
<td>몇 초 안에 캐시 수명.</td>
</tr>
<tr>
<td><code>etag</code></td>
<td><code>string</code></td>
<td>반환 버퍼의 ETag.</td>
</tr>
<tr>
<td><code>upstreamEtag</code></td>
<td><code>string</code></td>
<td>업스트림 이미지의 ETag.</td>
</tr>
<tr>
<td><code>optimized</code></td>
<td><code>boolean</code></td>
<td><code>true</code> <code>buffer</code>가 변형되었을 때 <code>false</code>는 상류 이미지가 반환되었을 때.</td>
</tr>
<tr>
<td><code>error</code></td>
<td><code>unknown</code></td>
<td>최적화가 실패하고 업스트림 이미지가 대신 반환되었을 때만 현재.</td>
</tr>
</tbody></table>
<p>함수는 순서에 있는 뒤에 오는 단계 실행합니다:</p>
<ol>
<li><code>opts.minimumCacheTTL</code> 및 업스트림 <code>Cache-Control</code> <code>s-maxage</code> 또는 <code>max-age</code> 지시어의 큰 <code>maxAge</code>을 컴퓨터로 변환합니다.</li>
<li><code>imageUpstream.buffer</code>의 마법 바이트에서 콘텐츠 유형을 감지합니다.</li>
<li><code>ImageError</code>을 <code>statusCode</code> 400으로 던져 버퍼가 인식되지 않았거나 이미지가 SVG 및 <code>opts.dangerouslyAllowSVG</code>가 <code>false</code>일 때.</li>
<li>애니메이션 WebP, PNG 및 GIF 소스를 최적화하고 <code>logger.warnOnce</code>을 호출합니다.</li>
<li>SVG, ICO, ICNS, BMP, JXL, HEIC 및 TIFF 소스를 무효화합니다.</li>
<li>출력 유형 선택: <code>paramsResult.mimeType</code> 비empty 때, <code>image/jpeg</code> WebP 또는 AVIF 소스에 대한 유형이 요구되지 않을 때, 그렇지 않으면 검출 된 소스 유형.</li>
<li>이미지를 재 인코딩하고 재 인코딩합니다. 출력은 소스 이미지의 EXIF 오리엔테이션에 따라 자동 회전됩니다.</li>
<li>실패시 <code>maxAge</code> 세트와 <code>opts.minimumCacheTTL</code> 및 <code>result.error</code>의 잡힌 값으로 업스트림 버퍼와 콘텐츠 유형을 반환합니다. 실패는 던지지 않습니다.</li>
</ol>
<h3 id="getmaxage">getMaxAge</h3>
<pre data-lang="ts"><code>function getMaxAge(cacheControl: string | null | undefined): number</code></pre>
<p><code>Cache-Control</code> 헤더 값을 파고 <code>s-maxage</code> 지시어를 반환하거나 <code>s-maxage</code>가 부패될 때 <code>max-age</code> 지시어는 초의 정수 번호로 반환한다. <code>0</code>를 반환하면 지시어가 현재 또는 그 값이 숫자가 아닙니다. 이 이미지 최적화자는 <code>maxAge</code>를 컴퓨팅 할 때 상류 응답에 적용됩니다.</p>
<pre data-lang="ts"><code>const maxAge = getMaxAge('public, max-age=120') // 120</code></pre>
<h3 id="getsharp">getSharp</h3>
<pre data-lang="ts"><code>function getSharp(
  concurrency: number | null | undefined,
  operationCache: boolean | null | undefined
): typeof import('sharp').default</code></pre>
<p>한 번 <code>sharp</code> 모듈을로드하고 구성을 적용하고, memoized 인스턴스를 반환합니다.</p>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>concurrency</code></td>
<td><code>number | null | undefined</code></td>
<td>libvips 스레드 풀 크기. 숫자가 없을 때, 기본은 4에서 개발 또는 2로 나누어 현재 concurrency 생산, 최소 1입니다.</td>
</tr>
<tr>
<td><code>operationCache</code></td>
<td><code>boolean | null | undefined</code></td>
<td>불린이 <code>sharp.cache()</code>로 전달되면 libvips 동작 캐시를 활성화하거나 비활성화합니다.</td>
</tr>
</tbody></table>
<p>첫 번째 로드에서 <code>getSharp</code>은 HEIF (AVIF), JPEG, GIF, PNG, SVG 및 WebP에 libvips 이미지 로더를 제한합니다. <code>sharp</code>가 설치되지 않은 경우 <code>npm install --cpu=wasm32 sharp</code>를 실행하는 오류를 발생시킵니다.</p>
<h3 id="imageerror">ImageError</h3>
<pre data-lang="ts"><code>class ImageError extends Error {
  statusCode: number
  constructor(statusCode: number, message: string)
}</code></pre>
<p>오류 유형은 <code>imageOptimizerTransform</code>에 의해 잘못된 입력을 던졌습니다. <code>statusCode</code>는 400 또는 그 이상의 때 보존됩니다. 낮은 값은 500으로 대체됩니다.</p>
<h2 id="good-to-know">좋은 알고</h2>
<ul>
<li><code>sharp</code>은 필수이며 <code>getSharp</code> 또는 <code>imageOptimizerTransform</code>가 최적화된 첫 번째 이미지로 첫 번째 호출에 lazily로드됩니다. 동일한 인스턴스는 나중에 재사용됩니다.</li>
<li><code>sharp</code>은 <code>safeImageOptimization</code>가 활성화되면 사용하지 않습니다.</li>
<li>모듈은 의도적으로 매우 작은 가져오기 그래서 그것은 노동자 또는 아이 과정과 같은 별도의 과정에서 신속하게로드합니다. 그것의 파일 위치 및 내보내기은 안정적인 공공 계약입니다.</li>
<li><code>imageUpstream</code>의 <code>contentType</code> 필드는 검출에 사용되지 않습니다. 내용 유형은 버퍼의 첫 번째 바이트에서 감지됩니다.</li>
<li>최적화 실패는 던지지 않습니다. <code>imageOptimizerTransform</code>는 결과 <code>error</code> 세트와 업스트림 버퍼를 반환합니다.</li>
<li>애니메이션 WebP, PNG 및 GIF 이미지는 최적화되지 않습니다. SVG, ICO, ICNS, BMP, JXL, HEIC 및 TIFF 이미지는 항상 최적화없이 통과됩니다.</li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="optimizing-a-fetched-image">fetched 이미지 최적화</h3>
<p>상류 이미지를 묶고 웹P로 변환하여 응답 헤더를 상류 메타데이터로 변환합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="optimize.ts"'><code>import { imageOptimizerTransform } from 'next/experimental/image-optimizer-transform'

const logger = {
  error: (...args: unknown[]) =&gt; console.error(...args),
  warnOnce: (message: string) =&gt; console.warn(message),
}

const upstream = await fetch('https://example.com/me.png')

const result = await imageOptimizerTransform(
  {
    buffer: Buffer.from(await upstream.arrayBuffer()),
    contentType: upstream.headers.get('content-type'),
    cacheControl: upstream.headers.get('cache-control'),
    etag: upstream.headers.get('etag') ?? 'unknown',
  },
  {
    href: 'https://example.com/me.png',
    width: 64,
    quality: 75,
    mimeType: 'image/webp',
  },
  { minimumCacheTTL: 60, timeoutInSeconds: 10, logger }
)

if (result.error) {
  // Optimization failed. result.buffer contains the upstream image.
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="optimize.js"'><code>import { imageOptimizerTransform } from 'next/experimental/image-optimizer-transform'

const logger = {
  error: (...args) =&gt; console.error(...args),
  warnOnce: (message) =&gt; console.warn(message),
}

const upstream = await fetch('https://example.com/me.png')

const result = await imageOptimizerTransform(
  {
    buffer: Buffer.from(await upstream.arrayBuffer()),
    contentType: upstream.headers.get('content-type'),
    cacheControl: upstream.headers.get('cache-control'),
    etag: upstream.headers.get('etag') ?? 'unknown',
  },
  {
    href: 'https://example.com/me.png',
    width: 64,
    quality: 75,
    mimeType: 'image/webp',
  },
  { minimumCacheTTL: 60, timeoutInSeconds: 10, logger }
)

if (result.error) {
  // Optimization failed. result.buffer contains the upstream image.
}</code></pre>
<h3 id="configuring-sharp-with-getsharp">getSharp로 날카로운 구성</h3>
<p><code>getSharp</code>을 사용하여 같은 로더 제한 및 concurrency limits와 함께 예리하게로드하십시오. Next.js 이미지 최적화기.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="metadata.ts"'><code>import { getSharp } from 'next/experimental/image-optimizer-transform'

const sharp = getSharp(1, false)
const metadata = await sharp(buffer).metadata()</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="metadata.js"'><code>import { getSharp } from 'next/experimental/image-optimizer-transform'

const sharp = getSharp(1, false)
const metadata = await sharp(buffer).metadata()</code></pre>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <code>next/experimental/image-optimizer-transform</code> module exposes the transformation step of Next.js <a href="#/docs/app/api-reference/components/image">Image Optimization</a> as a standalone Node.js module with a small dependency graph, so image resizing and format conversion (powered by <a href="https://sharp.pixelplumbing.com/">sharp</a>) can run outside the main server process.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={1,3} title="optimize.ts"'><code>import { imageOptimizerTransform } from 'next/experimental/image-optimizer-transform'

const result = await imageOptimizerTransform(
  {
    buffer: upstreamBuffer, // Buffer of the source image
    contentType: null,
    cacheControl: 'public, max-age=120',
    etag: 'source-etag',
  },
  { href: '/me.png', width: 64, quality: 75, mimeType: 'image/webp' },
  { minimumCacheTTL: 60 }
)
// result.contentType === 'image/webp'</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={1,3} title="optimize.js"'><code>import { imageOptimizerTransform } from 'next/experimental/image-optimizer-transform'

const result = await imageOptimizerTransform(
  {
    buffer: upstreamBuffer, // Buffer of the source image
    contentType: null,
    cacheControl: 'public, max-age=120',
    etag: 'source-etag',
  },
  { href: '/me.png', width: 64, quality: 75, mimeType: 'image/webp' },
  { minimumCacheTTL: 60 }
)
// result.contentType === 'image/webp'</code></pre>
<h2 id="reference">Reference</h2>
<h3 id="imageoptimizertransform">imageOptimizerTransform</h3>
<pre data-lang="ts"><code>async function imageOptimizerTransform(
  imageUpstream: ImageUpstream,
  paramsResult: ImageOptimizerTransformParams,
  opts?: ImageOptimizerTransformOptions
): Promise&lt;ImageOptimizerResult&gt;</code></pre>
<p>Validates an upstream image, optimizes it with sharp or <code>@next/safe-image-optimization</code>, and returns the result with caching metadata.</p>
<h4 id="imageupstream">imageUpstream</h4>
<table>
<thead>
<tr>
<th>Field</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>buffer</code></td>
<td><code>Buffer</code></td>
<td>The source image bytes.</td>
</tr>
<tr>
<td><code>contentType</code></td>
<td><code>string | null | undefined</code></td>
<td>The content type reported upstream. Not trusted; the type is detected from the buffer.</td>
</tr>
<tr>
<td><code>cacheControl</code></td>
<td><code>string | null | undefined</code></td>
<td>The upstream <code>Cache-Control</code> header. Used to compute <code>maxAge</code>.</td>
</tr>
<tr>
<td><code>etag</code></td>
<td><code>string</code></td>
<td>The upstream ETag. Returned as <code>upstreamEtag</code>, and as <code>etag</code> when optimization is skipped.</td>
</tr>
</tbody></table>
<h4 id="paramsresult">paramsResult</h4>
<table>
<thead>
<tr>
<th>Field</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>href</code></td>
<td><code>string</code></td>
<td>The source URL of the image. Used in log and error messages.</td>
</tr>
<tr>
<td><code>width</code></td>
<td><code>number</code></td>
<td>The target width in pixels.</td>
</tr>
<tr>
<td><code>quality</code></td>
<td><code>number</code></td>
<td>The target quality, an integer between 1 and 100.</td>
</tr>
<tr>
<td><code>mimeType</code></td>
<td><code>string</code></td>
<td>The requested output MIME type. An empty string means no preference.</td>
</tr>
</tbody></table>
<h4 id="opts">opts</h4>
<p>All fields are optional.</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>dangerouslyAllowSVG</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Allows SVG sources. When <code>false</code>, an SVG source throws an <code>ImageError</code>.</td>
</tr>
<tr>
<td><code>minimumCacheTTL</code></td>
<td><code>number</code></td>
<td><code>0</code></td>
<td>The minimum <code>maxAge</code> of the result, in seconds.</td>
</tr>
<tr>
<td><code>concurrency</code></td>
<td><code>number | null</code></td>
<td><code>undefined</code></td>
<td>With sharp, the number of libvips threads used for each image. With <code>safeImageOptimization</code>, the maximum number of images optimized in parallel. The default value is derived from the available CPU cores.</td>
</tr>
<tr>
<td><code>operationCache</code></td>
<td><code>boolean | null</code></td>
<td><code>undefined</code></td>
<td>Enables or disables the libvips operation cache. When not a boolean, sharp's default is used. Only used by sharp.</td>
</tr>
<tr>
<td><code>maxInputPixels</code></td>
<td><code>number</code></td>
<td><code>undefined</code></td>
<td>The maximum number of pixels in a source image. When omitted, sharp's default of <code>268402689</code> is used.</td>
</tr>
<tr>
<td><code>sequentialRead</code></td>
<td><code>boolean | null</code></td>
<td><code>undefined</code></td>
<td>Passed to sharp as <a href="https://sharp.pixelplumbing.com/api-constructor/#new"><code>sequentialRead</code></a>. Only used by sharp.</td>
</tr>
<tr>
<td><code>timeoutInSeconds</code></td>
<td><code>number</code></td>
<td><code>7</code></td>
<td>Per-image processing timeout.</td>
</tr>
<tr>
<td><code>mozjpeg</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Encodes JPEG output with mozjpeg. Much slower, but produces smaller files.</td>
</tr>
<tr>
<td><code>safeImageOptimization</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Optimizes with <code>@next/safe-image-optimization</code> instead of sharp.</td>
</tr>
<tr>
<td><code>logger</code></td>
<td><code>object</code></td>
<td><code>undefined</code></td>
<td>A logger with <code>error(...args)</code> and <code>warnOnce(message)</code>. When omitted, no logging occurs.</td>
</tr>
</tbody></table>
<p>These correspond to the <a href="#/docs/app/api-reference/config/next-config-js/images"><code>images</code></a> and <code>experimental.imgOpt*</code> options in <code>next.config.js</code>, but the defaults are not the same. For example, Next.js defaults <code>images.minimumCacheTTL</code> to <code>14400</code>. <code>safeImageOptimization</code> corresponds to <code>experimental.imgOptSafeMode.nextImage</code>.</p>
<p>When <code>safeImageOptimization</code> is <code>true</code>, only WebP, PNG, JPEG, and GIF output are supported. Requesting another output type returns the upstream image with <code>error</code> set. <code>operationCache</code> and <code>sequentialRead</code> are ignored.</p>
<h4 id="returns">Returns</h4>
<p><code>Promise&lt;ImageOptimizerResult&gt;</code> with the following fields:</p>
<table>
<thead>
<tr>
<th>Field</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>buffer</code></td>
<td><code>Buffer</code></td>
<td>The optimized image, or the upstream image when optimization is skipped or failed.</td>
</tr>
<tr>
<td><code>contentType</code></td>
<td><code>string</code></td>
<td>The MIME type of <code>buffer</code>.</td>
</tr>
<tr>
<td><code>maxAge</code></td>
<td><code>number</code></td>
<td>The cache lifetime in seconds.</td>
</tr>
<tr>
<td><code>etag</code></td>
<td><code>string</code></td>
<td>The ETag for the returned buffer.</td>
</tr>
<tr>
<td><code>upstreamEtag</code></td>
<td><code>string</code></td>
<td>The ETag of the upstream image.</td>
</tr>
<tr>
<td><code>optimized</code></td>
<td><code>boolean</code></td>
<td><code>true</code> when <code>buffer</code> was transformed, <code>false</code> when the upstream image was returned.</td>
</tr>
<tr>
<td><code>error</code></td>
<td><code>unknown</code></td>
<td>Present only when optimization failed and the upstream image was returned instead.</td>
</tr>
</tbody></table>
<p>The function runs the following steps in order:</p>
<ol>
<li>Computes <code>maxAge</code> as the greater of <code>opts.minimumCacheTTL</code> and the upstream <code>Cache-Control</code> <code>s-maxage</code> or <code>max-age</code> directive.</li>
<li>Detects the content type from the magic bytes of <code>imageUpstream.buffer</code>.</li>
<li>Throws an <code>ImageError</code> with <code>statusCode</code> 400 when the buffer is not a recognized image, or when the image is SVG and <code>opts.dangerouslyAllowSVG</code> is <code>false</code>.</li>
<li>Returns animated WebP, PNG, and GIF sources unoptimized, and calls <code>logger.warnOnce</code>.</li>
<li>Returns SVG, ICO, ICNS, BMP, JXL, HEIC, and TIFF sources unmodified.</li>
<li>Selects the output type: <code>paramsResult.mimeType</code> when non-empty, <code>image/jpeg</code> for WebP or AVIF sources when no type is requested, otherwise the detected source type.</li>
<li>Resizes and re-encodes the image. The output is auto-rotated according to the EXIF orientation of the source image.</li>
<li>On failure, returns the upstream buffer and content type with <code>maxAge</code> set to <code>opts.minimumCacheTTL</code> and the caught value on <code>result.error</code>. The failure does not throw.</li>
</ol>
<h3 id="getmaxage">getMaxAge</h3>
<pre data-lang="ts"><code>function getMaxAge(cacheControl: string | null | undefined): number</code></pre>
<p>Parses a <code>Cache-Control</code> header value and returns the <code>s-maxage</code> directive, or the <code>max-age</code> directive when <code>s-maxage</code> is absent, as an integer number of seconds. Returns <code>0</code> when neither directive is present or its value is not a number. This is the same parsing the image optimizer applies to upstream responses when computing <code>maxAge</code>.</p>
<pre data-lang="ts"><code>const maxAge = getMaxAge('public, max-age=120') // 120</code></pre>
<h3 id="getsharp">getSharp</h3>
<pre data-lang="ts"><code>function getSharp(
  concurrency: number | null | undefined,
  operationCache: boolean | null | undefined
): typeof import('sharp').default</code></pre>
<p>Loads the <code>sharp</code> module once, applies configuration, and returns the memoized instance.</p>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>concurrency</code></td>
<td><code>number | null | undefined</code></td>
<td>The libvips thread pool size. When not a number, the default is the current concurrency divided by 4 in development or 2 in production, with a minimum of 1.</td>
</tr>
<tr>
<td><code>operationCache</code></td>
<td><code>boolean | null | undefined</code></td>
<td>When a boolean, passed to <code>sharp.cache()</code> to enable or disable the libvips operation cache.</td>
</tr>
</tbody></table>
<p>On first load, <code>getSharp</code> restricts libvips image loaders to HEIF (AVIF), JPEG, GIF, PNG, SVG, and WebP. If <code>sharp</code> is not installed, it throws an error that suggests running <code>npm install --cpu=wasm32 sharp</code>.</p>
<h3 id="imageerror">ImageError</h3>
<pre data-lang="ts"><code>class ImageError extends Error {
  statusCode: number
  constructor(statusCode: number, message: string)
}</code></pre>
<p>The error type thrown by <code>imageOptimizerTransform</code> for invalid input. <code>statusCode</code> is preserved when it is 400 or greater. Any lower value is replaced with 500.</p>
<h2 id="good-to-know">Good to know</h2>
<ul>
<li><code>sharp</code> is required and is loaded lazily on the first call to <code>getSharp</code> or the first image that <code>imageOptimizerTransform</code> optimizes. The same instance is reused afterwards.</li>
<li><code>sharp</code> is not used if <code>safeImageOptimization</code> is enabled.</li>
<li>The module intentionally imports very little so it loads quickly in a separate process, such as a worker or child process. Its file location and exports are a stable public contract.</li>
<li>The <code>contentType</code> field of <code>imageUpstream</code> is not used for detection. The content type is detected from the first bytes of the buffer.</li>
<li>Optimization failures do not throw. <code>imageOptimizerTransform</code> returns the upstream buffer with <code>error</code> set on the result.</li>
<li>Animated WebP, PNG, and GIF images are returned unoptimized. SVG, ICO, ICNS, BMP, JXL, HEIC, and TIFF images are always passed through without optimization.</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="optimizing-a-fetched-image">Optimizing a fetched image</h3>
<p>Fetch an upstream image and convert it to WebP, using the response headers as the upstream metadata.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="optimize.ts"'><code>import { imageOptimizerTransform } from 'next/experimental/image-optimizer-transform'

const logger = {
  error: (...args: unknown[]) =&gt; console.error(...args),
  warnOnce: (message: string) =&gt; console.warn(message),
}

const upstream = await fetch('https://example.com/me.png')

const result = await imageOptimizerTransform(
  {
    buffer: Buffer.from(await upstream.arrayBuffer()),
    contentType: upstream.headers.get('content-type'),
    cacheControl: upstream.headers.get('cache-control'),
    etag: upstream.headers.get('etag') ?? 'unknown',
  },
  {
    href: 'https://example.com/me.png',
    width: 64,
    quality: 75,
    mimeType: 'image/webp',
  },
  { minimumCacheTTL: 60, timeoutInSeconds: 10, logger }
)

if (result.error) {
  // Optimization failed. result.buffer contains the upstream image.
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="optimize.js"'><code>import { imageOptimizerTransform } from 'next/experimental/image-optimizer-transform'

const logger = {
  error: (...args) =&gt; console.error(...args),
  warnOnce: (message) =&gt; console.warn(message),
}

const upstream = await fetch('https://example.com/me.png')

const result = await imageOptimizerTransform(
  {
    buffer: Buffer.from(await upstream.arrayBuffer()),
    contentType: upstream.headers.get('content-type'),
    cacheControl: upstream.headers.get('cache-control'),
    etag: upstream.headers.get('etag') ?? 'unknown',
  },
  {
    href: 'https://example.com/me.png',
    width: 64,
    quality: 75,
    mimeType: 'image/webp',
  },
  { minimumCacheTTL: 60, timeoutInSeconds: 10, logger }
)

if (result.error) {
  // Optimization failed. result.buffer contains the upstream image.
}</code></pre>
<h3 id="configuring-sharp-with-getsharp">Configuring sharp with getSharp</h3>
<p>Use <code>getSharp</code> to load sharp with the same loader restrictions and concurrency limits as the Next.js image optimizer.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="metadata.ts"'><code>import { getSharp } from 'next/experimental/image-optimizer-transform'

const sharp = getSharp(1, false)
const metadata = await sharp(buffer).metadata()</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="metadata.js"'><code>import { getSharp } from 'next/experimental/image-optimizer-transform'

const sharp = getSharp(1, false)
const metadata = await sharp(buffer).metadata()</code></pre>
`
})
