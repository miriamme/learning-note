registerDocument("/docs/app/guides/videos", {
  ko: `<p>이 페이지는 다음에 비디오를 사용하는 방법을 개요.js 애플리케이션, 저장 및 표시하는 방법을 보여주는 비디오 파일을 영향을 미치는 성능.</p>
<h2 id="using-video-and-iframe"><code>&lt;video&gt;</code> 및 <code>&lt;iframe&gt;</code> 사용</h2>
<p>동영상은 HTML <code>&lt;video&gt;</code> 태그를 사용하여 페이지에 삽입 할 수 있으며, 외부 플랫폼 호스팅 비디오에 대한 <code>&lt;iframe&gt;</code>.</p>
<h3 id="video"><code>&lt;video&gt;</code></h3>
<p>HTML <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video">&lt;video&gt;</a> 태그는 자체 호스팅 또는 직접 비디오 콘텐츠를 제공 할 수 있으며 재생 및 외관에 전체 제어를 허용합니다.</p>
<pre data-lang='jsx title="app/ui/video.jsx"'><code>export function Video() {
  return (
    &lt;video
      width="320"
      height="240"
      poster="/path/to/poster.jpg"
      controls
      preload="none"
    &gt;
      &lt;source src="/path/to/video.mp4" type="video/mp4" /&gt;
      &lt;track
        src="/path/to/captions.vtt"
        kind="subtitles"
        srcLang="en"
        label="English"
      /&gt;
      Your browser does not support the video tag.
    &lt;/video&gt;
  )
}</code></pre>
<h3 id="common-video-tag-attributes">Common <code>&lt;video&gt;</code> 태그 속성</h3>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>설명</th>
<th>예 값</th>
</tr>
</thead>
<tbody><tr>
<td><code>src</code></td>
<td>비디오 파일의 소스를 지정합니다.</td>
<td><code>&lt;video src="/path/to/video.mp4" /&gt;</code></td>
</tr>
<tr>
<td><code>width</code></td>
<td>비디오 플레이어의 폭을 설정합니다.</td>
<td><code>&lt;video width="320" /&gt;</code></td>
</tr>
<tr>
<td><code>height</code></td>
<td>비디오 플레이어의 높이를 설정합니다.</td>
<td><code>&lt;video height="240" /&gt;</code></td>
</tr>
<tr>
<td><code>controls</code></td>
<td>현재, 그것은 재생 제어의 기본 세트를 표시합니다.</td>
<td><code>&lt;video controls /&gt;</code></td>
</tr>
<tr>
<td><code>autoPlay</code></td>
<td>자동적으로 페이지로드가 될 때 비디오를 재생 시작합니다. 참고 : Autoplay 정책은 브라우저에서 다를 수 있습니다.</td>
<td><code>&lt;video autoPlay /&gt;</code></td>
</tr>
<tr>
<td><code>loop</code></td>
<td>비디오 재생을 반복합니다.</td>
<td><code>&lt;video loop /&gt;</code></td>
</tr>
<tr>
<td><code>muted</code></td>
<td>기본적으로 오디오를 움켜잡습니다. <code>autoPlay</code>과 함께 사용했던 종종.</td>
<td><code>&lt;video muted /&gt;</code></td>
</tr>
<tr>
<td><code>poster</code></td>
<td>첫 번째 프레임이 사용할 때까지 비디오 박스에 표시된 이미지입니다.</td>
<td><code>&lt;video poster="/poster.jpg" /&gt;</code></td>
</tr>
<tr>
<td><code>preload</code></td>
<td>비디오가 어떻게 전하느냐를 지정합니다. 값: <code>none</code>, <code>metadata</code>, <code>auto</code>.</td>
<td><code>&lt;video preload="none" /&gt;</code></td>
</tr>
<tr>
<td><code>playsInline</code></td>
<td>iOS 기기에서 인라인 재생이 가능하므로 iOS Safari에서 작업하는 자동 재생이 필요합니다.</td>
<td><code>&lt;video playsInline /&gt;</code></td>
</tr>
</tbody></table>
<blockquote>
<p>알아 두기</p>
<p><code>autoPlay</code> 속성을 사용할 때, 그것은 또한 <code>muted</code> 속성을 포함 하 여 비디오가 대부분의 브라우저에서 자동으로 재생 및 iOS 기기와 호환에 대 한 <code>playsInline</code> 속성.</p>
</blockquote>
<p>종합적인 비디오 속성 목록을 위해서는 MDN 문서를 참조하세요. <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video#attributes">↗ MDN documentation</a></p>
<h3 id="video-best-practices">Video best 관행</h3>
<ul>
<li>크기: <code>width</code> 및 <code>height</code> 또는 CSS <code>aspect-ratio</code>를 설정하므로 브라우저는 파일로드 전에 상자를 예약합니다. 치수가 붕괴없이 비디오와 다음 <a href="https://web.dev/articles/cls">Cumulative Layout Shift</a>에 대한 계산을 설정 한 페이지의 나머지를 밀어.</li>
<li>포스터 이미지 : <code>poster</code>을 사용하여 비디오로드를 채우기 위해 예약 된 상자를 채우기 위해 <code>preload="none"</code>와 특히 프레임이 재생 시작 될 때까지 fetched되지 않습니다.</li>
<li>Fallback Content: <code>&lt;video&gt;</code> 태그를 사용 하면, 동영상 재생을 지원하지 않는 브라우저에 태그 내부의 fallback content가 포함되어 있습니다.</li>
<li>자막 또는 캡션: 청각의 deaf 또는 단단한 사용자를 위한 자막 또는 캡션을 포함하십시오. <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/track">&lt;track&gt;</a> 태그를 <code>&lt;video&gt;</code> 요소로 사용하여 캡션 파일 소스를 지정하십시오.</li>
<li>접근 가능한 통제: 표준 HTML5 영상 통제는 키보드 항법과 스크린 독자 겸용성을 위해 추천됩니다. 고급 요구 사항에 대해 <a href="https://github.com/cookpete/react-player">react-player</a> 또는 <a href="https://videojs.com/">video.js</a>와 같은 제3자 플레이어를 고려하여 접근 가능한 컨트롤 및 일관된 브라우저 경험을 제공합니다.</li>
</ul>
<h3 id="iframe"><code>&lt;iframe&gt;</code></h3>
<p>HTML <code>&lt;iframe&gt;</code> 태그는 YouTube 또는 Vimeo와 같은 외부 플랫폼에서 비디오를 삽입 할 수 있습니다.</p>
<pre data-lang='jsx title="app/page.jsx"'><code>export default function Page() {
  return (
    &lt;iframe src="https://www.youtube.com/embed/19g66ezsKAg" allowFullScreen /&gt;
  )
}</code></pre>
<h3 id="common-iframe-tag-attributes">Common <code>&lt;iframe&gt;</code> 태그 속성</h3>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>설명</th>
<th>예 값</th>
</tr>
</thead>
<tbody><tr>
<td><code>src</code></td>
<td>페이지의 URL을 embed.</td>
<td><code>&lt;iframe src="https://example.com" /&gt;</code></td>
</tr>
<tr>
<td><code>width</code></td>
<td>iframe의 너비를 설정합니다.</td>
<td><code>&lt;iframe width="500" /&gt;</code></td>
</tr>
<tr>
<td><code>height</code></td>
<td>iframe의 높이를 설정합니다.</td>
<td><code>&lt;iframe height="300" /&gt;</code></td>
</tr>
<tr>
<td><code>allowFullScreen</code></td>
<td>iframe 콘텐츠가 풀 스크린 모드에서 표시됩니다.</td>
<td><code>&lt;iframe allowFullScreen /&gt;</code></td>
</tr>
<tr>
<td><code>sandbox</code></td>
<td>iframe 내에서 콘텐츠에 대한 추가 제한을 활성화합니다.</td>
<td><code>&lt;iframe sandbox /&gt;</code></td>
</tr>
<tr>
<td><code>loading</code></td>
<td>로딩 동작 최적화(예: 지연 로딩).</td>
<td><code>&lt;iframe loading="lazy" /&gt;</code></td>
</tr>
<tr>
<td><code>style</code></td>
<td><code>aspect-ratio</code>과 같은 CSS를 고정 모양을 유지하려면.</td>
<td><code>&lt;iframe style={{ border: 0 }} /&gt;</code></td>
</tr>
<tr>
<td><code>title</code></td>
<td>iframe의 제목을 제공하여 접근성을 지원합니다.</td>
<td><code>&lt;iframe title="Description" /&gt;</code></td>
</tr>
</tbody></table>
<p>크기가 축소되지 않고 iframe은 콘텐츠로드가 비디오와 동일 할 때까지 붕괴합니다. <code>width</code> 및 <code>height</code> 또는 <code>aspect-ratio</code>를 <code>loading="lazy"</code>로 특히 가져 오는 경우 주변 페이지가 그려진 후 긴 해결 할 수 있습니다.</p>
<p>iframe 속성의 종합 목록은 MDN 문서를 참조합니다. <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe#attributes">↗ MDN documentation</a></p>
<h3 id="choosing-a-video-embedding-method">비디오 embedding 방법을 선택</h3>
<p>Next.js 애플리케이션에 비디오를 포함 할 수 있는 두 가지 방법이 있습니다.</p>
<ul>
<li>자체 호스팅 또는 직접 비디오 파일 : 플레이어의 기능과 외관에 대한 자세한 제어를 필요로 시나리오에 대한 <code>&lt;video&gt;</code> 태그를 사용하여 자체 호스팅 된 비디오를 엠베드. Next.js 내의 이 통합 방법은 비디오 콘텐츠의 사용자 정의 및 제어를 허용합니다.</li>
<li>비디오 호스팅 서비스 (YouTube, Vimeo 등)를 사용하여 : YouTube 또는 Vimeo와 같은 비디오 호스팅 서비스를 위해 <code>&lt;iframe&gt;</code> 태그를 사용하여 iframe 기반 플레이어를 수용 할 수 있습니다. 이 방법에는 플레이어를 통해 일부 컨트롤이 제한되어 있지만, 이 플랫폼에서 제공하는 사용 및 기능의 용이성을 제공합니다.</li>
</ul>
<p>애플리케이션의 요구 사항과 사용자 경험에 맞게 정렬하는 embedding 방법을 선택하십시오.</p>
<h3 id="embedding-externally-hosted-videos">외부 호스팅 비디오를 Embedding</h3>
<p>외부 플랫폼에서 비디오를 삽입하려면 다음을 사용할 수 있습니다.js는 비디오 정보를 fetch하고 React Suspense는 떨어지는 상태를 처리하는 데 사용됩니다.</p>
<p>1. 비디오 embedding에 대한 Server Component를 만듭니다.</p>
<p>첫 번째 단계는 비디오에 삽입하기위한 적절한 iframe을 생성하는 Server 컴포넌트를 만들 것입니다. 이 컴포넌트는 비디오의 소스 URL을 fetch하고 iframe을 렌더링합니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ Server Component</a></p>
<pre data-lang='jsx title="app/ui/video-component.jsx"'><code>export default async function VideoComponent() {
  const src = await getVideoSrc()

  return &lt;iframe src={src} allowFullScreen /&gt;
}</code></pre>
<p>2. React Suspense를 사용하여 비디오 컴포넌트를 스트리밍</p>
<p>Server Component를 만들기 후 비디오를 embed로 설정한 다음 단계는 <a href="https://react.dev/reference/react/Suspense">React Suspense</a>를 사용하여 컴포넌트를 스트림하는 것입니다. <a href="#/docs/app/api-reference/file-conventions/loading">↗ stream</a></p>
<pre data-lang='jsx title="app/page.jsx"'><code>import { Suspense } from 'react'
import VideoComponent from '../ui/VideoComponent.jsx'

export default function Page() {
  return (
    &lt;section&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading video...&lt;/p&gt;}&gt;
        &lt;VideoComponent /&gt;
      &lt;/Suspense&gt;
      {/* Other content of the page */}
    &lt;/section&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>외부 플랫폼에서 비디오를 삽입 할 때 다음 모범 사례를 고려하십시오.</p>
<ul>
<li>비디오 embeds가 반응합니다. CSS를 사용하여 iframe 또는 비디오 플레이어가 다른 화면 크기에 적응합니다.</li>
<li>네트워크 조건을 기반으로 한 비디오 로딩 전략을 구현, 특히 제한된 데이터 계획으로 사용자를위한. <a href="https://yoast.com/site-speed-tips-for-faster-video/">↗ strategies for loading videos</a></li>
</ul>
</blockquote>
<p>이 접근은 더 나은 사용자 경험에서 결과 차단에서 페이지를 방지, 사용자가 페이지와 상호 작용할 수 있는 동안 비디오 컴포넌트 스트림.</p>
<p>더 많은 참여와 유익한 로딩 경험을 위해, 가을백 UI로 로딩 스켈레톤을 사용하는 것을 고려하십시오. 그래서 간단한 로딩 메시지를 보여주는 대신, 이처럼 비디오 플레이어와 유사한 스켈레톤을 보여줄 수 있습니다.</p>
<pre data-lang='jsx title="app/page.jsx"'><code>import { Suspense } from 'react'
import VideoComponent from '../ui/VideoComponent.jsx'
import VideoSkeleton from '../ui/VideoSkeleton.jsx'

export default function Page() {
  return (
    &lt;section&gt;
      &lt;Suspense fallback={&lt;VideoSkeleton /&gt;}&gt;
        &lt;VideoComponent /&gt;
      &lt;/Suspense&gt;
      {/* Other content of the page */}
    &lt;/section&gt;
  )
}</code></pre>
<h2 id="self-hosted-videos">Self-hosted 비디오</h2>
<p>Self-hosting 동영상은 몇 가지 이유로 선호 될 수 있습니다.</p>
<ul>
<li>완전한 통제와 독립: 각자 호스팅은 당신에게 영상 내용에, playback에서 외관에, 가득 차있는 소유권 및 통제를, 외부 플랫폼 constraints에서 해방하는, 당신의 영상 내용에 직접적인 관리를 줍니다.</li>
<li>특정한 필요를 위한 주문화: 동적인 배경 영상 같이 유일한 필요조건을 위해 이상, 디자인과 기능적인 필요에 맞추기 위하여 맞춤화할 수 있습니다.</li>
<li>성능 및 확장성 고려사항: 트래픽과 콘텐츠 크기를 효과적으로 증가시키기 위해 고형성 및 확장성이 모두 있는 스토리지 솔루션을 선택 합니다.</li>
<li>비용 및 통합: 스토리지 및 대역폭의 비용을 균형으로 Next.js 프레임워크와 더 넓은 기술 생태계에 쉽게 통합할 수 있습니다.</li>
</ul>
<h3 id="using-vercel-blob-for-video-hosting">Vercel Blob를 사용하여 비디오 호스팅</h3>
<p><a href="https://vercel.com/docs/vercel-blob?utm_source=next-site&amp;utm_medium=docs&amp;utm_campaign=next-website">Vercel Blob</a>는 Next.js와 잘 작동하는 확장 가능한 클라우드 스토리지 솔루션을 제공하는 비디오를 호스팅하는 효율적인 방법을 제공합니다. Vercel Blob를 사용하여 비디오를 호스팅하는 방법은 다음과 같습니다.</p>
<p>1. Vercel Blob에 동영상을 업로드</p>
<p>Vercel 대시보드에서 "Storage"탭으로 이동하고 <a href="https://vercel.com/docs/vercel-blob?utm_source=next-site&amp;utm_medium=docs&amp;utm_campaign=next-website">Vercel Blob</a> 저장소를 선택하십시오. Blob 테이블의 오른쪽 코너에서 "업로드"버튼을 클릭하고 클릭하십시오. 그런 다음 업로드하려는 비디오 파일을 선택하십시오. 업로드 완료 후, 비디오 파일은 Blob 테이블에 나타납니다.</p>
<p>또는 서버 동작을 사용하여 비디오를 업로드 할 수 있습니다. 자세한 설명은 서버 측 업로드에 Vercel 문서를 참조하십시오. Vercel은 클라이언트 측의 업로드도 지원합니다. 이 방법은 특정 사용 사례에 대해 선호 할 수 있습니다. <a href="https://vercel.com/docs/vercel-blob/server-upload">↗ server-side uploads</a> <a href="https://vercel.com/docs/vercel-blob/client-upload">↗ client-side uploads</a></p>
<p>2. Next.js에서 비디오를 표시합니다.</p>
<p>비디오 업로드 및 저장되면 Next.js 애플리케이션에서 표시 할 수 있습니다. <code>&lt;video&gt;</code> 태그 및 React Suspense를 사용하여 이것을 수행하는 방법의 예입니다.</p>
<pre data-lang='jsx title="app/page.jsx"'><code>import { Suspense } from 'react'
import { list } from '@vercel/blob'

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading video...&lt;/p&gt;}&gt;
      &lt;VideoComponent fileName="my-video.mp4" /&gt;
    &lt;/Suspense&gt;
  )
}

async function VideoComponent({ fileName }) {
  const { blobs } = await list({
    prefix: fileName,
    limit: 1,
  })
  const { url } = blobs[0]

  return (
    &lt;video controls preload="none" aria-label="Video player"&gt;
      &lt;source src={url} type="video/mp4" /&gt;
      Your browser does not support the video tag.
    &lt;/video&gt;
  )
}</code></pre>
<p>이 접근 방식에서, 페이지는 <code>VideoComponent</code>를 사용하여 비디오를 표시하는 비디오의 <code>@vercel/blob</code> URL을 사용합니다. React Suspense는 비디오 URL이 fetched 때까지 fallback을 표시하는 데 사용됩니다. 비디오는 표시될 준비가되어 있습니다.</p>
<h3 id="adding-subtitles-to-your-video">비디오에 자막을 추가</h3>
<p>비디오에 자막이 있다면 <code>&lt;video&gt;</code> 태그 내부 <code>&lt;track&gt;</code> 요소를 사용하여 쉽게 추가 할 수 있습니다. 비디오 파일과 비슷한 방법으로 <a href="https://vercel.com/docs/vercel-blob?utm_source=next-site&amp;utm_medium=docs&amp;utm_campaign=next-website">Vercel Blob</a>에서 자막 파일을 fetch 할 수 있습니다. <code>&lt;VideoComponent&gt;</code>를 업데이트 할 수 있는 방법은 자막을 포함.</p>
<pre data-lang='jsx title="app/page.jsx"'><code>async function VideoComponent({ fileName }) {
  const { blobs } = await list({
    prefix: fileName,
    limit: 2,
  })
  const { url } = blobs[0]
  const { url: captionsUrl } = blobs[1]

  return (
    &lt;video controls preload="none" aria-label="Video player"&gt;
      &lt;source src={url} type="video/mp4" /&gt;
      &lt;track src={captionsUrl} kind="subtitles" srcLang="en" label="English" /&gt;
      Your browser does not support the video tag.
    &lt;/video&gt;
  )
}</code></pre>
<p>이 접근 방식에 따라, 당신은 효과적으로 자기 호스팅을 통합하고 Next.js 애플리케이션에 비디오를 통합 할 수 있습니다.</p>
<h2 id="resources">지원하다</h2>
<p>비디오 최적화 및 모범 사례에 대해 더 알아 보려면 다음 리소스를 참조하십시오.</p>
<ul>
<li>비디오 형식과 코덱 이해: MP4와 같은 올바른 형식과 코덱을 선택, 웹 최적화에 대한 호환성 또는 웹M, 귀하의 비디오 요구. 자세한 내용은, 볼 수 모질라의 가이드 비디오 코덱. <a href="https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Video_codecs">↗ Mozilla's guide on video codecs</a></li>
<li>비디오 압축: FFmpeg와 같은 도구를 사용하여 효과적으로 파일 크기로 비디오를 압축하고 품질을 밸런싱하십시오. FFmpeg의 공식 웹 사이트에서 압축 기술에 대해 알아보십시오. <a href="https://www.ffmpeg.org/">↗ FFmpeg's official website</a></li>
<li>해결 및 비트레이트 조정 : 모바일 장치에 대한 낮은 설정과 더불어 시청 플랫폼에 따라 해상도와 비트레이트를 조정합니다. <a href="https://www.dacast.com/blog/bitrate-vs-resolution/#:~:text=The%20two%20measure%20different%20aspects,yield%20different%20qualities%20of%20video">↗ resolution and bitrate</a></li>
<li>Content Delivery Networks (CDNs): 비디오 전송 속도를 향상시키고 높은 트래픽을 관리하기 위해 CDN을 활용. Vercel Blob와 같은 일부 저장 솔루션을 사용할 때 CDN 기능은 자동으로 당신을 위해 처리됩니다. CDN과 그 혜택에 대해 자세히 알아보세요. <a href="https://vercel.com/docs/cdn?utm_source=next-site&amp;utm_medium=docs&amp;utm_campaign=next-website">↗ 더 알아보기</a></li>
</ul>
<p>다음으로 비디오를 통합하는 동영상 스트리밍 플랫폼을 살펴보세요.js 프로젝트:</p>
<h3 id="open-source-next-video-component">오픈 소스 <code>next-video</code> 컴포넌트</h3>
<ul>
<li><a href="https://vercel.com/docs/vercel-blob?utm_source=next-site&amp;utm_medium=docs&amp;utm_campaign=next-website">Vercel Blob</a>, S3, Backblaze 및 Mux를 포함한 다양한 호스팅 서비스와 호환되는 Next.js의 <code>&lt;Video&gt;</code> 컴포넌트을 제공합니다.</li>
<li>다른 호스팅 서비스와 <code>next-video.dev</code>을 사용하는 자세한 문서. <a href="https://next-video.dev/docs">↗ Detailed documentation</a></li>
</ul>
<h3 id="cloudinary-integration">Cloudinary Integration</h3>
<ul>
<li>Cloudinary를 사용하여 공식 문서 및 통합 가이드 Next.js. <a href="https://next.cloudinary.dev/">↗ documentation and integration guide</a></li>
<li>drop-in 비디오 지원을위한 <code>&lt;CldVideoPlayer&gt;</code> 컴포넌트를 포함합니다. <a href="https://next.cloudinary.dev/cldvideoplayer/basic-usage">↗ drop-in video support</a></li>
<li><a href="https://github.com/cloudinary-community/cloudinary-examples/tree/main/examples/nextjs-cldvideoplayer-abr">Adaptive Bitrate Streaming</a>을 포함한 Next.js와 Cloudinary를 통합하는 예제를 찾습니다. <a href="https://github.com/cloudinary-community/cloudinary-examples/?tab=readme-ov-file#nextjs">↗ examples</a></li>
<li>Node.js SDK를 포함한 다른 Cloudinary 라이브러리도 사용할 수 있습니다. <a href="https://cloudinary.com/documentation">↗ Cloudinary libraries</a></li>
</ul>
<h3 id="mux-video-api">Mux Video API</h3>
<ul>
<li>Mux는 Mux와 Next.js를 사용하여 비디오 과정을 만들기위한 스타터 템플릿을 제공합니다. <a href="https://github.com/muxinc/video-course-starter-kit">↗ starter template</a></li>
<li>다음의 고성능 비디오를 embedding 위한 Mux의 권고에 대해 알아보세요.js application. <a href="https://www.mux.com/for/nextjs">↗ high-performance video for your Next.js application</a></li>
<li>다음으로 Mux를 데모하는 프로젝트 보기.js. <a href="https://with-mux-video.vercel.app/">↗ example project</a></li>
</ul>
<h3 id="fastly">빠르게</h3>
<ul>
<li>수요 및 스트리밍 미디어에 대한 비디오의 빠른 솔루션에 대해 자세히 알아보기 Next.js. <a href="https://www.fastly.com/products/streaming-media/video-on-demand">↗ video on demand</a></li>
</ul>
<h3 id="imagekitio-integration">ImageKit.io 통합</h3>
<ul>
<li>다음으로 ImageKit을 통합하는 공식 빠른 시작 가이드를 확인하십시오.js. <a href="https://imagekit.io/docs/integration/nextjs">↗ official quick start guide</a></li>
<li>통합은 <code>&lt;IKVideo&gt;</code> 컴포넌트을 제공하며, 원활한 비디오 지원을 제공합니다. <a href="https://imagekit.io/docs/integration/nextjs#rendering-videos">↗ seamless video support</a></li>
<li>Node.js SDK와 같은 다른 ImageKit 라이브러리를 탐색할 수도 있습니다. <a href="https://imagekit.io/docs">↗ ImageKit libraries</a></li>
</ul>
`,
  en: `<p>This page outlines how to use videos with Next.js applications, showing how to store and display video files without affecting performance.</p>
<h2 id="using-video-and-iframe">Using <code>&lt;video&gt;</code> and <code>&lt;iframe&gt;</code></h2>
<p>Videos can be embedded on the page using the HTML <strong><code>&lt;video&gt;</code></strong> tag for direct video files and <strong><code>&lt;iframe&gt;</code></strong> for external platform-hosted videos.</p>
<h3 id="video"><code>&lt;video&gt;</code></h3>
<p>The HTML <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video"><code>&lt;video&gt;</code></a> tag can embed self-hosted or directly served video content, allowing full control over the playback and appearance.</p>
<pre data-lang='jsx title="app/ui/video.jsx"'><code>export function Video() {
  return (
    &lt;video
      width="320"
      height="240"
      poster="/path/to/poster.jpg"
      controls
      preload="none"
    &gt;
      &lt;source src="/path/to/video.mp4" type="video/mp4" /&gt;
      &lt;track
        src="/path/to/captions.vtt"
        kind="subtitles"
        srcLang="en"
        label="English"
      /&gt;
      Your browser does not support the video tag.
    &lt;/video&gt;
  )
}</code></pre>
<h3 id="common-video-tag-attributes">Common <code>&lt;video&gt;</code> tag attributes</h3>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>Description</th>
<th>Example Value</th>
</tr>
</thead>
<tbody><tr>
<td><code>src</code></td>
<td>Specifies the source of the video file.</td>
<td><code>&lt;video src="/path/to/video.mp4" /&gt;</code></td>
</tr>
<tr>
<td><code>width</code></td>
<td>Sets the width of the video player.</td>
<td><code>&lt;video width="320" /&gt;</code></td>
</tr>
<tr>
<td><code>height</code></td>
<td>Sets the height of the video player.</td>
<td><code>&lt;video height="240" /&gt;</code></td>
</tr>
<tr>
<td><code>controls</code></td>
<td>If present, it displays the default set of playback controls.</td>
<td><code>&lt;video controls /&gt;</code></td>
</tr>
<tr>
<td><code>autoPlay</code></td>
<td>Automatically starts playing the video when the page loads. Note: Autoplay policies vary across browsers.</td>
<td><code>&lt;video autoPlay /&gt;</code></td>
</tr>
<tr>
<td><code>loop</code></td>
<td>Loops the video playback.</td>
<td><code>&lt;video loop /&gt;</code></td>
</tr>
<tr>
<td><code>muted</code></td>
<td>Mutes the audio by default. Often used with <code>autoPlay</code>.</td>
<td><code>&lt;video muted /&gt;</code></td>
</tr>
<tr>
<td><code>poster</code></td>
<td>An image shown in the video's box until the first frame is available.</td>
<td><code>&lt;video poster="/poster.jpg" /&gt;</code></td>
</tr>
<tr>
<td><code>preload</code></td>
<td>Specifies how the video is preloaded. Values: <code>none</code>, <code>metadata</code>, <code>auto</code>.</td>
<td><code>&lt;video preload="none" /&gt;</code></td>
</tr>
<tr>
<td><code>playsInline</code></td>
<td>Enables inline playback on iOS devices, often necessary for autoplay to work on iOS Safari.</td>
<td><code>&lt;video playsInline /&gt;</code></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When using the <code>autoPlay</code> attribute, it is important to also include the <code>muted</code> attribute to ensure the video plays automatically in most browsers and the <code>playsInline</code> attribute for compatibility with iOS devices.</p>
</blockquote>
<p>For a comprehensive list of video attributes, refer to the <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video#attributes">MDN documentation</a>.</p>
<h3 id="video-best-practices">Video best practices</h3>
<ul>
<li><strong>Dimensions:</strong> Set <code>width</code> and <code>height</code>, or a CSS <code>aspect-ratio</code>, so the browser reserves the box before the file loads. A video without dimensions collapses and then pushes the rest of the page down, which counts against <a href="https://web.dev/articles/cls">Cumulative Layout Shift</a>.</li>
<li><strong>Poster Image:</strong> Use <code>poster</code> to fill that reserved box while the video loads, especially with <code>preload="none"</code>, where no frame is fetched until playback starts.</li>
<li><strong>Fallback Content:</strong> When using the <code>&lt;video&gt;</code> tag, include fallback content inside the tag for browsers that do not support video playback.</li>
<li><strong>Subtitles or Captions:</strong> Include subtitles or captions for users who are deaf or hard of hearing. Utilize the <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/track"><code>&lt;track&gt;</code></a> tag with your <code>&lt;video&gt;</code> elements to specify caption file sources.</li>
<li><strong>Accessible Controls:</strong> Standard HTML5 video controls are recommended for keyboard navigation and screen reader compatibility. For advanced needs, consider third-party players like <a href="https://github.com/cookpete/react-player">react-player</a> or <a href="https://videojs.com/">video.js</a>, which offer accessible controls and consistent browser experience.</li>
</ul>
<h3 id="iframe"><code>&lt;iframe&gt;</code></h3>
<p>The HTML <code>&lt;iframe&gt;</code> tag allows you to embed videos from external platforms like YouTube or Vimeo.</p>
<pre data-lang='jsx title="app/page.jsx"'><code>export default function Page() {
  return (
    &lt;iframe src="https://www.youtube.com/embed/19g66ezsKAg" allowFullScreen /&gt;
  )
}</code></pre>
<h3 id="common-iframe-tag-attributes">Common <code>&lt;iframe&gt;</code> tag attributes</h3>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>Description</th>
<th>Example Value</th>
</tr>
</thead>
<tbody><tr>
<td><code>src</code></td>
<td>The URL of the page to embed.</td>
<td><code>&lt;iframe src="https://example.com" /&gt;</code></td>
</tr>
<tr>
<td><code>width</code></td>
<td>Sets the width of the iframe.</td>
<td><code>&lt;iframe width="500" /&gt;</code></td>
</tr>
<tr>
<td><code>height</code></td>
<td>Sets the height of the iframe.</td>
<td><code>&lt;iframe height="300" /&gt;</code></td>
</tr>
<tr>
<td><code>allowFullScreen</code></td>
<td>Allows the iframe content to be displayed in full-screen mode.</td>
<td><code>&lt;iframe allowFullScreen /&gt;</code></td>
</tr>
<tr>
<td><code>sandbox</code></td>
<td>Enables an extra set of restrictions on the content within the iframe.</td>
<td><code>&lt;iframe sandbox /&gt;</code></td>
</tr>
<tr>
<td><code>loading</code></td>
<td>Optimize loading behavior (e.g., lazy loading).</td>
<td><code>&lt;iframe loading="lazy" /&gt;</code></td>
</tr>
<tr>
<td><code>style</code></td>
<td>Apply CSS, such as an <code>aspect-ratio</code> to keep the box a fixed shape.</td>
<td><code>&lt;iframe style={{ border: 0 }} /&gt;</code></td>
</tr>
<tr>
<td><code>title</code></td>
<td>Provides a title for the iframe to support accessibility.</td>
<td><code>&lt;iframe title="Description" /&gt;</code></td>
</tr>
</tbody></table>
<p>An iframe without dimensions collapses until its content loads, the same as a video. Give it <code>width</code> and <code>height</code> or an <code>aspect-ratio</code>, particularly with <code>loading="lazy"</code>, where the embed can resolve long after the surrounding page has painted.</p>
<p>For a comprehensive list of iframe attributes, refer to the <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe#attributes">MDN documentation</a>.</p>
<h3 id="choosing-a-video-embedding-method">Choosing a video embedding method</h3>
<p>There are two ways you can embed videos in your Next.js application:</p>
<ul>
<li><strong>Self-hosted or direct video files:</strong> Embed self-hosted videos using the <code>&lt;video&gt;</code> tag for scenarios requiring detailed control over the player's functionality and appearance. This integration method within Next.js allows for customization and control of your video content.</li>
<li><strong>Using video hosting services (YouTube, Vimeo, etc.):</strong> For video hosting services like YouTube or Vimeo, you'll embed their iframe-based players using the <code>&lt;iframe&gt;</code> tag. While this method limits some control over the player, it offers ease of use and features provided by these platforms.</li>
</ul>
<p>Choose the embedding method that aligns with your application's requirements and the user experience you aim to deliver.</p>
<h3 id="embedding-externally-hosted-videos">Embedding externally hosted videos</h3>
<p>To embed videos from external platforms, you can use Next.js to fetch the video information and React Suspense to handle the fallback state while loading.</p>
<p><strong>1. Create a Server Component for video embedding</strong></p>
<p>The first step is to create a <a href="#/docs/app/getting-started/server-and-client-components">Server Component</a> that generates the appropriate iframe for embedding the video. This component will fetch the source URL for the video and render the iframe.</p>
<pre data-lang='jsx title="app/ui/video-component.jsx"'><code>export default async function VideoComponent() {
  const src = await getVideoSrc()

  return &lt;iframe src={src} allowFullScreen /&gt;
}</code></pre>
<p><strong>2. Stream the video component using React Suspense</strong></p>
<p>After creating the Server Component to embed the video, the next step is to <a href="#/docs/app/api-reference/file-conventions/loading">stream</a> the component using <a href="https://react.dev/reference/react/Suspense">React Suspense</a>.</p>
<pre data-lang='jsx title="app/page.jsx"'><code>import { Suspense } from 'react'
import VideoComponent from '../ui/VideoComponent.jsx'

export default function Page() {
  return (
    &lt;section&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading video...&lt;/p&gt;}&gt;
        &lt;VideoComponent /&gt;
      &lt;/Suspense&gt;
      {/* Other content of the page */}
    &lt;/section&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When embedding videos from external platforms, consider the following best practices:</p>
<ul>
<li>Ensure the video embeds are responsive. Use CSS to make the iframe or video player adapt to different screen sizes.</li>
<li>Implement <a href="https://yoast.com/site-speed-tips-for-faster-video/">strategies for loading videos</a> based on network conditions, especially for users with limited data plans.</li>
</ul>
</blockquote>
<p>This approach results in a better user experience as it prevents the page from blocking, meaning the user can interact with the page while the video component streams in.</p>
<p>For a more engaging and informative loading experience, consider using a loading skeleton as the fallback UI. So instead of showing a simple loading message, you can show a skeleton that resembles the video player like this:</p>
<pre data-lang='jsx title="app/page.jsx"'><code>import { Suspense } from 'react'
import VideoComponent from '../ui/VideoComponent.jsx'
import VideoSkeleton from '../ui/VideoSkeleton.jsx'

export default function Page() {
  return (
    &lt;section&gt;
      &lt;Suspense fallback={&lt;VideoSkeleton /&gt;}&gt;
        &lt;VideoComponent /&gt;
      &lt;/Suspense&gt;
      {/* Other content of the page */}
    &lt;/section&gt;
  )
}</code></pre>
<h2 id="self-hosted-videos">Self-hosted videos</h2>
<p>Self-hosting videos may be preferable for several reasons:</p>
<ul>
<li><strong>Complete control and independence</strong>: Self-hosting gives you direct management over your video content, from playback to appearance, ensuring full ownership and control, free from external platform constraints.</li>
<li><strong>Customization for specific needs</strong>: Ideal for unique requirements, like dynamic background videos, it allows for tailored customization to align with design and functional needs.</li>
<li><strong>Performance and scalability considerations</strong>: Choose storage solutions that are both high-performing and scalable, to support increasing traffic and content size effectively.</li>
<li><strong>Cost and integration</strong>: Balance the costs of storage and bandwidth with the need for easy integration into your Next.js framework and broader tech ecosystem.</li>
</ul>
<h3 id="using-vercel-blob-for-video-hosting">Using Vercel Blob for video hosting</h3>
<p><a href="https://vercel.com/docs/vercel-blob?utm_source=next-site&amp;utm_medium=docs&amp;utm_campaign=next-website">Vercel Blob</a> offers an efficient way to host videos, providing a scalable cloud storage solution that works well with Next.js. Here's how you can host a video using Vercel Blob:</p>
<p><strong>1. Uploading a video to Vercel Blob</strong></p>
<p>In your Vercel dashboard, navigate to the "Storage" tab and select your <a href="https://vercel.com/docs/vercel-blob?utm_source=next-site&amp;utm_medium=docs&amp;utm_campaign=next-website">Vercel Blob</a> store. In the Blob table's upper-right corner, find and click the "Upload" button. Then, choose the video file you wish to upload. After the upload completes, the video file will appear in the Blob table.</p>
<p>Alternatively, you can upload your video using a server action. For detailed instructions, refer to the Vercel documentation on <a href="https://vercel.com/docs/vercel-blob/server-upload">server-side uploads</a>. Vercel also supports <a href="https://vercel.com/docs/vercel-blob/client-upload">client-side uploads</a>. This method may be preferable for certain use cases.</p>
<p><strong>2. Displaying the video in Next.js</strong></p>
<p>Once the video is uploaded and stored, you can display it in your Next.js application. Here's an example of how to do this using the <code>&lt;video&gt;</code> tag and React Suspense:</p>
<pre data-lang='jsx title="app/page.jsx"'><code>import { Suspense } from 'react'
import { list } from '@vercel/blob'

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading video...&lt;/p&gt;}&gt;
      &lt;VideoComponent fileName="my-video.mp4" /&gt;
    &lt;/Suspense&gt;
  )
}

async function VideoComponent({ fileName }) {
  const { blobs } = await list({
    prefix: fileName,
    limit: 1,
  })
  const { url } = blobs[0]

  return (
    &lt;video controls preload="none" aria-label="Video player"&gt;
      &lt;source src={url} type="video/mp4" /&gt;
      Your browser does not support the video tag.
    &lt;/video&gt;
  )
}</code></pre>
<p>In this approach, the page uses the video's <code>@vercel/blob</code> URL to display the video using the <code>VideoComponent</code>. React Suspense is used to show a fallback until the video URL is fetched and the video is ready to be displayed.</p>
<h3 id="adding-subtitles-to-your-video">Adding subtitles to your video</h3>
<p>If you have subtitles for your video, you can easily add them using the <code>&lt;track&gt;</code> element inside your <code>&lt;video&gt;</code> tag. You can fetch the subtitle file from <a href="https://vercel.com/docs/vercel-blob?utm_source=next-site&amp;utm_medium=docs&amp;utm_campaign=next-website">Vercel Blob</a> in a similar way as the video file. Here's how you can update the <code>&lt;VideoComponent&gt;</code> to include subtitles.</p>
<pre data-lang='jsx title="app/page.jsx"'><code>async function VideoComponent({ fileName }) {
  const { blobs } = await list({
    prefix: fileName,
    limit: 2,
  })
  const { url } = blobs[0]
  const { url: captionsUrl } = blobs[1]

  return (
    &lt;video controls preload="none" aria-label="Video player"&gt;
      &lt;source src={url} type="video/mp4" /&gt;
      &lt;track src={captionsUrl} kind="subtitles" srcLang="en" label="English" /&gt;
      Your browser does not support the video tag.
    &lt;/video&gt;
  )
}</code></pre>
<p>By following this approach, you can effectively self-host and integrate videos into your Next.js applications.</p>
<h2 id="resources">Resources</h2>
<p>To continue learning more about video optimization and best practices, please refer to the following resources:</p>
<ul>
<li><strong>Understanding video formats and codecs</strong>: Choose the right format and codec, like MP4 for compatibility or WebM for web optimization, for your video needs. For more details, see <a href="https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Video_codecs">Mozilla's guide on video codecs</a>.</li>
<li><strong>Video compression</strong>: Use tools like FFmpeg to effectively compress videos, balancing quality with file size. Learn about compression techniques at <a href="https://www.ffmpeg.org/">FFmpeg's official website</a>.</li>
<li><strong>Resolution and bitrate adjustment</strong>: Adjust <a href="https://www.dacast.com/blog/bitrate-vs-resolution/#:~:text=The%20two%20measure%20different%20aspects,yield%20different%20qualities%20of%20video">resolution and bitrate</a> based on the viewing platform, with lower settings for mobile devices.</li>
<li><strong>Content Delivery Networks (CDNs)</strong>: Utilize a CDN to enhance video delivery speed and manage high traffic. When using some storage solutions, such as Vercel Blob, CDN functionality is automatically handled for you. <a href="https://vercel.com/docs/cdn?utm_source=next-site&amp;utm_medium=docs&amp;utm_campaign=next-website">Learn more</a> about CDNs and their benefits.</li>
</ul>
<p>Explore these video streaming platforms for integrating video into your Next.js projects:</p>
<h3 id="open-source-next-video-component">Open source <code>next-video</code> component</h3>
<ul>
<li>Provides a <code>&lt;Video&gt;</code> component for Next.js, compatible with various hosting services including <a href="https://vercel.com/docs/vercel-blob?utm_source=next-site&amp;utm_medium=docs&amp;utm_campaign=next-website">Vercel Blob</a>, S3, Backblaze, and Mux.</li>
<li><a href="https://next-video.dev/docs">Detailed documentation</a> for using <code>next-video.dev</code> with different hosting services.</li>
</ul>
<h3 id="cloudinary-integration">Cloudinary Integration</h3>
<ul>
<li>Official <a href="https://next.cloudinary.dev/">documentation and integration guide</a> for using Cloudinary with Next.js.</li>
<li>Includes a <code>&lt;CldVideoPlayer&gt;</code> component for <a href="https://next.cloudinary.dev/cldvideoplayer/basic-usage">drop-in video support</a>.</li>
<li>Find <a href="https://github.com/cloudinary-community/cloudinary-examples/?tab=readme-ov-file#nextjs">examples</a> of integrating Cloudinary with Next.js including <a href="https://github.com/cloudinary-community/cloudinary-examples/tree/main/examples/nextjs-cldvideoplayer-abr">Adaptive Bitrate Streaming</a>.</li>
<li>Other <a href="https://cloudinary.com/documentation">Cloudinary libraries</a> including a Node.js SDK are also available.</li>
</ul>
<h3 id="mux-video-api">Mux Video API</h3>
<ul>
<li>Mux provides a <a href="https://github.com/muxinc/video-course-starter-kit">starter template</a> for creating a video course with Mux and Next.js.</li>
<li>Learn about Mux's recommendations for embedding <a href="https://www.mux.com/for/nextjs">high-performance video for your Next.js application</a>.</li>
<li>Explore an <a href="https://with-mux-video.vercel.app/">example project</a> demonstrating Mux with Next.js.</li>
</ul>
<h3 id="fastly">Fastly</h3>
<ul>
<li>Learn more about integrating Fastly's solutions for <a href="https://www.fastly.com/products/streaming-media/video-on-demand">video on demand</a> and streaming media into Next.js.</li>
</ul>
<h3 id="imagekitio-integration">ImageKit.io Integration</h3>
<ul>
<li>Check out the <a href="https://imagekit.io/docs/integration/nextjs">official quick start guide</a> for integrating ImageKit with Next.js.</li>
<li>The integration provides an <code>&lt;IKVideo&gt;</code> component, offering <a href="https://imagekit.io/docs/integration/nextjs#rendering-videos">seamless video support</a>.</li>
<li>You can also explore other <a href="https://imagekit.io/docs">ImageKit libraries</a>, such as the Node.js SDK, which is also available.</li>
</ul>
`
})
