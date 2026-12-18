registerDocument("/docs/app/api-reference/components/image", {
  ko: `<p>Next.js 이미지 컴포넌트는 자동 이미지 최적화를위한 HTML <code>&lt;img&gt;</code> 요소를 확장합니다.</p>
<pre data-lang='jsx title="app/page.js"'><code>import Image from 'next/image'

export default function Page() {
  return (
    &lt;Image
      src="/profile.png"
      width={500}
      height={500}
      alt="Picture of the author"
    /&gt;
  )
}</code></pre>
<h2 id="reference">레퍼런스</h2>
<h3 id="props">속성</h3>
<p>다음과 같은 제안</p>
<table>
<thead>
<tr>
<th>Prop</th>
<th>예제</th>
<th>타입</th>
<th>(주)</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/components/image#src"><code>src</code></a></td>
<td><code>src="/profile.png"</code></td>
<td>문자열</td>
<td>필수</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#alt"><code>alt</code></a></td>
<td><code>alt="Picture of the author"</code></td>
<td>문자열</td>
<td>필수</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#width-and-height"><code>width</code></a></td>
<td><code>width={500}</code></td>
<td>Integer (px)</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#width-and-height"><code>height</code></a></td>
<td><code>height={500}</code></td>
<td>Integer (px)</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#fill"><code>fill</code></a></td>
<td><code>fill={true}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#loader"><code>loader</code></a></td>
<td><code>loader={imageLoader}</code></td>
<td>함수</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#sizes"><code>sizes</code></a></td>
<td><code>sizes="(max-width: 768px) 100vw, 33vw"</code></td>
<td>문자열</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#quality"><code>quality</code></a></td>
<td><code>quality={80}</code></td>
<td>Integer (1-100)</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#preload"><code>preload</code></a></td>
<td><code>preload={true}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#placeholder"><code>placeholder</code></a></td>
<td><code>placeholder="blur"</code></td>
<td>문자열</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#style"><code>style</code></a></td>
<td><code>style={{objectFit: "contain"}}</code></td>
<td>Object</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#onloadingcomplete"><code>onLoadingComplete</code></a></td>
<td><code>onLoadingComplete={img =&gt; done())}</code></td>
<td>함수</td>
<td>Deprecated</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#onload"><code>onLoad</code></a></td>
<td><code>onLoad={event =&gt; done())}</code></td>
<td>함수</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#onerror"><code>onError</code></a></td>
<td><code>onError(event =&gt; fail()}</code></td>
<td>함수</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#loading"><code>loading</code></a></td>
<td><code>loading="lazy"</code></td>
<td>문자열</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#blurdataurl"><code>blurDataURL</code></a></td>
<td><code>blurDataURL="data:image/jpeg..."</code></td>
<td>문자열</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#unoptimized"><code>unoptimized</code></a></td>
<td><code>unoptimized={true}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#overridesrc"><code>overrideSrc</code></a></td>
<td><code>overrideSrc="/seo.png"</code></td>
<td>문자열</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#decoding"><code>decoding</code></a></td>
<td><code>decoding="async"</code></td>
<td>문자열</td>
<td>-</td>
</tr>
</tbody></table>
<h4 id="src"><code>src</code></h4>
<p>이미지의 근원. 뒤에 오는 것의 한개일 수 있습니다:</p>
<p>내부 경로 문자열.</p>
<pre data-lang="jsx"><code>&lt;Image src="/profile.png" /&gt;</code></pre>
<p>절대 외부 URL (무엇을 RemotePatterns로 구성). <a href="#/docs/app/api-reference/components/image#remotepatterns">↗ remotePatterns</a></p>
<pre data-lang="jsx"><code>&lt;Image src="https://example.com/profile.png" /&gt;</code></pre>
<p>정적 가져오기.</p>
<pre data-lang="jsx"><code>import profile from './profile.png'

export default function Page() {
  return &lt;Image src={profile} /&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>보안상의 이유로, 기본 <a href="#/docs/app/api-reference/components/image#loader">로더</a>를 사용하여 이미지 최적화 API는 <code>src</code> 이미지를 fetching 할 때 헤더를 전달하지 않습니다. <code>src</code> 이미지가 인증이 필요하면, 최적화된 이미지를 사용하지 않도록 고려해야 합니다. <a href="#/docs/app/api-reference/components/image#unoptimized">↗ unoptimized</a></p>
</blockquote>
<h4 id="alt"><code>alt</code></h4>
<p><code>alt</code> 속성은 화면 리더 및 검색 엔진에 대한 이미지를 설명하는 데 사용됩니다. 이미지가 비활성화되거나 오류가 발생하면 이미지가 떨어지는 텍스트이기도합니다.</p>
<p>페이지의 의미를 변경하지 않고 이미지를 교체 할 수 있는 텍스트를 포함해야 합니다. 이미지 보충을 의미하지 않고 이미 이미지의 밑에 캡션에서 제공된 정보를 반복해서는 안됩니다. <a href="https://html.spec.whatwg.org/multipage/images.html#general-guidelines">↗ without changing the meaning of the page</a></p>
<p>이미지가 순조롭게 장식되거나 사용자를 위해 의도하지 않으면 <code>alt</code> 속성은 빈 문자열 (<code>alt=""</code>)이어야합니다. <a href="https://html.spec.whatwg.org/multipage/images.html#a-purely-decorative-image-that-doesn't-add-any-information">↗ purely decorative</a> <a href="https://html.spec.whatwg.org/multipage/images.html#an-image-not-intended-for-the-user">↗ not intended for the user</a></p>
<blockquote>
<p>이미지 접근성 지침에 대해 자세히 알아보세요. <a href="https://html.spec.whatwg.org/multipage/images.html#alt">↗ image accessibility guidelines</a></p>
</blockquote>
<h4 id="width-and-height"><code>width</code> 및 <code>height</code></h4>
<p><code>width</code> 및 <code>height</code> 속성은 픽셀의 인트라스틱 이미지 크기를 나타냅니다. 이 속성은 브라우저에서 사용되는 정확한 측면 비율을 삽입하여 이미지에 대한 공간을 예약하고 로딩 중에 레이아웃 이동을 방지합니다. CSS에 의해 제어되는 이미지의 렌더링 크기를 결정하지 않습니다. <a href="https://developer.mozilla.org/en-US/docs/Glossary/Intrinsic_Size">↗ intrinsic</a></p>
<pre data-lang="jsx"><code>&lt;Image src="/profile.png" width={500} height={500} /&gt;</code></pre>
<p><code>width</code>과 <code>height</code> 속성을 모두 설정해야 합니다.</p>
<ul>
<li>이미지는 statically 가져오기됩니다.</li>
<li>이미지에는 <code>fill</code> 속성이 있습니다. <a href="#/docs/app/api-reference/components/image#fill">↗ fill property</a></li>
</ul>
<p>높이와 폭이 알 수 없는 경우 <code>fill</code> 속성을 사용하는 것이 좋습니다. <a href="#/docs/app/api-reference/components/image#fill">↗ fill property</a></p>
<h4 id="fill"><code>fill</code></h4>
<p>이미지가 부모 요소의 크기로 확장되도록 boolean.</p>
<pre data-lang="js"><code>&lt;Image src="/profile.png" fill={true} /&gt;</code></pre>
<p><strong>Positioning</strong>:</p>
<ul>
<li>부모 요소는 <code>position: "relative"</code>, <code>"fixed"</code>, <code>"absolute"</code>을 할당해야 합니다.</li>
<li>기본적으로 <code>&lt;img&gt;</code> 요소는 <code>position: "absolute"</code>를 사용합니다.</li>
</ul>
<p>Object Fit</p>
<p>스타일이 이미지에 적용되지 않으면 이미지는 용기에 맞게 뻗어질 것입니다. 자르기 및 스케일링을 제어하기 위해 <code>objectFit</code>을 사용할 수 있습니다.</p>
<ul>
<li><code>"contain"</code>: 이미지는 콘테이너를 적합하골 종횡비를 보존하기 위하여 아래로 확장될 것입니다.</li>
<li><code>"cover"</code>: 이미지는 콘테이너를 채우고 자르기질 것입니다.</li>
</ul>
<blockquote>
<p><a href="https://developer.mozilla.org/en-US/docs/Web/CSS/position">position</a> 및 <a href="https://developer.mozilla.org/docs/Web/CSS/object-fit">object-fit</a>에 대해 자세히 알아보세요.</p>
</blockquote>
<h4 id="loader"><code>loader</code></h4>
<p>이미지 URL을 생성하는 데 사용되는 사용자 정의 기능. 기능은 다음과 같은 매개 변수를 수신하고 이미지의 URL 문자열을 반환합니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/components/image#src"><code>src</code></a></li>
<li><a href="#/docs/app/api-reference/components/image#width-and-height"><code>width</code></a></li>
<li><a href="#/docs/app/api-reference/components/image#quality"><code>quality</code></a></li>
</ul>
<pre data-lang="js"><code>'use client'

import Image from 'next/image'

const imageLoader = ({ src, width, quality }) =&gt; {
  return \`https://example.com/\${src}?w=\${width}&amp;q=\${quality || 75}\`
}

export default function Page() {
  return (
    &lt;Image
      loader={imageLoader}
      src="me.png"
      alt="Picture of the author"
      width={500}
      height={500}
    /&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>onLoad</code>과 같은 props를 사용하여 함수를 수용하고, <a href="https://react.dev/reference/rsc/use-client">클라이언트 컴포넌트</a>를 사용하여 제공된 기능을 직렬화해야 합니다.</p>
</blockquote>
<p>또는 <code>next.config.js</code>의 LoaderFile 구성을 사용하여 prop을 전달하지 않고 <code>next/image</code>의 모든 인스턴스를 구성할 수 있습니다. <a href="#/docs/app/api-reference/components/image#loaderfile">↗ loaderFile</a></p>
<p><code>next.config.js</code>의 대부분의 <code>images</code> 옵션은 내장 이미지 최적화 API를 구성하고 사용자 정의 로더에 의해 <code>images</code>에 적용되지 않습니다. 이 보안 관련 옵션 <a href="#/docs/app/api-reference/components/image#remotepatterns">images.remotePatterns</a>, <a href="#/docs/app/api-reference/components/image#localpatterns">images.localPatterns</a>, <a href="#/docs/app/api-reference/components/image#dangerouslyallowlocalip">images.dangerouslyAllowLocalIP</a>, <a href="#/docs/app/api-reference/components/image#dangerouslyallowsvg">images.dangerouslyAllowSVG</a>, <a href="#/docs/app/api-reference/components/image#contentdispositiontype">images.contentDispositionType</a> 및 <a href="#/docs/app/api-reference/components/image#contentsecuritypolicy">images.contentSecurityPolicy</a>을 포함합니다. 그것은 유사한 보호를 실행하는 장전기까지 입니다.</p>
<h4 id="sizes"><code>sizes</code></h4>
<p>다른 점에서 이미지의 크기를 정의합니다. 브라우저에서 사용하는 생성 된 <code>srcset</code>에서 가장 적합한 크기를 선택하십시오.</p>
<pre data-lang="jsx"><code>import Image from 'next/image'

export default function Page() {
  return (
    &lt;div className="grid-element"&gt;
      &lt;Image
        fill
        src="/example.png"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><code>sizes</code>는 때 사용되어야 합니다:</p>
<ul>
<li>이미지는 <a href="#/docs/app/api-reference/components/image#fill">fill</a> prop을 사용하고 있습니다.</li>
<li>CSS는 이미지 응답을 만들기 위해 사용됩니다.</li>
</ul>
<p><code>sizes</code>이 누락되면 브라우저는 뷰포트(<code>100vw</code>)로 이미지가 넓어질 것입니다. 이것은 다운로드할 수 없는 큰 이미지를 일으킬 수 있습니다.</p>
<p>또한 <code>sizes</code>은 <code>srcset</code>가 생성되는 방법에 영향을 미칩니다.</p>
<ul>
<li><code>sizes</code>없이, <code>width</code> 이미지 : Next.js는 고정 크기 이미지에 적합한 <code>srcset</code> (예 : 1x, 2x)를 생성합니다.</li>
<li><code>sizes</code>없이, <code>fill</code> 이미지 : Next.js는 <a href="#/docs/app/api-reference/components/image#devicesizes">deviceSizes</a>에서 <code>srcset</code>를 생성하면 이미지가 전체 뷰 포트를 펼칩니다.</li>
<li><code>sizes</code>: Next.js는 풀 <code>srcset</code> (예: 640w, 750w, 등)을 생성하여 반응형 레이아웃에 최적화되어 있습니다.</li>
</ul>
<blockquote>
<p><code>srcset</code> 및 <code>sizes</code>에 대해 자세히 알아보기.dev 및 <a href="https://developer.mozilla.org/docs/Web/HTML/Element/img#sizes">mdn</a>. <a href="https://web.dev/learn/design/responsive-images/#sizes">↗ web.dev</a></p>
</blockquote>
<h4 id="quality"><code>quality</code></h4>
<p><code>1</code>과 <code>100</code> 사이의 정수는 최적화된 이미지의 품질을 설정합니다. 더 높은 값은 파일 크기와 시각적 임피던스를 증가시킵니다. 낮은 값은 파일 크기를 감소시키고 예리한 영향을 줄 수 있습니다.</p>
<pre data-lang="jsx"><code>// Default quality is 75
&lt;Image quality={75} /&gt;</code></pre>
<p><code>next.config.js</code>에서 자질을 구성하면, 리스트가 가장 가까운 입장에 응시할 수 있는 값이 있습니다. 예를 들어, 자질 : [50, <code>75</code>, 100], <code>80</code>의 품질은 <code>75</code>로 제공됩니다. 개발은 경고를 기록하므로 허용 목록에 값을 추가 할 수 있습니다. <a href="#/docs/app/api-reference/components/image#qualities">↗ qualities</a></p>
<blockquote>
<p>알아 두기</p>
<p>원본 이미지가 이미 낮은 품질인 경우, 고품질 값을 설정하면 외관을 개선하지 않고 파일 크기를 늘릴 수 있습니다.</p>
</blockquote>
<h4 id="style"><code>style</code></h4>
<p>CSS 스타일을 밑으로 이미지 요소로 전달할 수 있습니다.</p>
<pre data-lang="jsx"><code>const imageStyle = {
  borderRadius: '50%',
  border: '1px solid #fff',
  width: '100px',
  height: 'auto',
}

export default function ProfileImage() {
  return &lt;Image src="..." style={imageStyle} /&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>style</code> prop을 사용하여 사용자 정의 너비를 설정하려면 <code>height: 'auto'</code>를 설정하여 이미지의 측면 비율을 보존해야 합니다.</p>
</blockquote>
<h4 id="preload"><code>preload</code></h4>
<p>이미지가 미리 로드되면 나타내는 불린.</p>
<pre data-lang="jsx"><code>// Default preload is false
&lt;Image preload={false} /&gt;</code></pre>
<ul>
<li><code>true</code>: <code>&lt;head&gt;</code>에서 <code>&lt;link&gt;</code>를 삽입하여 이미지를 미리 로드합니다. <a href="https://web.dev/preload-responsive-images/">↗ Preloads</a></li>
<li><code>false</code>: 이미지를 미리 로드하지 않습니다.</li>
</ul>
<p>사용할 때</p>
<p><code>&lt;body&gt;</code>의 <code>&lt;img&gt;</code> 요소를 발견하기 전에 브라우저를 시작하기 위해 브라우저를 원할 때, 영웅 이미지와 같은 알려진 <a href="https://nextjs.org/learn/seo/web-performance/lcp">가장 큰 Contentful Paint (LCP)</a> 이미지를 미리로드하십시오.</p>
<p>사용할 때</p>
<ul>
<li>볼포트에 따라 가장 큰 Contentful Paint(LCP) 요소로 간주될 수 있는 여러 이미지가 있을 때. <a href="https://nextjs.org/learn/seo/web-performance/lcp">↗ 가장 큰 Contentful Paint (LCP)</a></li>
<li><code>loading</code> 속성이 사용될 때.</li>
</ul>
<p><code>preload</code>은 fetch 우선 순위를 설정하지 않습니다. 자체적으로 이미지와 <code>preload</code> 힌트는 브라우저의 기본 우선 순위를 사용합니다. <a href="https://developer.mozilla.org/docs/Web/API/HTMLImageElement/fetchPriority">fetchPriority</a>를 설정하면 Next.js는 <code>&lt;img&gt;</code> 요소와 <code>preload</code> 힌트 모두의 값을 전달하므로 <code>fetchPriority="high"</code>로 <code>preload</code>을 결합 할 수 있으므로 다른 요청에 따라 사전 처리해야 합니다.</p>
<p>대부분의 경우, <a href="#/docs/app/api-reference/components/image#loading">loading="eager"</a>을 사용 하 여 위-폴더의 이미지는 지연 로딩을 비활성화 합니다. <a href="https://developer.mozilla.org/docs/Web/API/HTMLImageElement/fetchPriority">fetchPriority="high"</a>를 추가 하 여 브라우저를 요청 하기 전에 그 다른 이미지. <code>fetchPriority</code> 혼자서 지연 로딩을 비활성화 하지 않습니다.</p>
<p>React는 서버 렌더링 중에 자동으로 사전 로드 eagerly 로드된 이미지도 할 수 있습니다. React의 이미지 사전 로드 동작에 대해 자세히 알아보세요. <a href="https://react.dev/reference/react-dom/components/img#controlling-image-preloading-during-server-rendering">↗ React's image preloading behavior</a></p>
<h4 id="priority"><code>priority</code></h4>
<p>Next.js 16부터 <code>priority</code> 속성이 우선적으로 나타났습니다. <a href="#/docs/app/api-reference/components/image#preload">preload</a>를 사용하여 동일한 사전 로드 동작을 보존하거나 <a href="#/docs/app/api-reference/components/image#loading">loading="eager"</a>를 사용하면 지연 로딩을 비활성화해야 합니다.</p>
<h4 id="loading"><code>loading</code></h4>
<p>이미지가 로드를 시작할 때 제어합니다.</p>
<pre data-lang="jsx"><code>// Defaults to lazy
&lt;Image loading="lazy" /&gt;</code></pre>
<ul>
<li><code>lazy</code>: 전망포트에서 계산된 거리를 도달할 때까지 이미지를 로딩합니다.</li>
<li><code>eager</code>: 페이지에 위치와 관계없이 이미지를 즉시로드합니다.</li>
</ul>
<p>이미지를 즉시로드 할 때 <code>eager</code> 만 사용하십시오.</p>
<blockquote>
<p><code>loading</code> 속성에 대해 자세히 알아보세요. <a href="https://developer.mozilla.org/docs/Web/HTML/Element/img#loading">↗ loading attribute</a></p>
</blockquote>
<h4 id="placeholder"><code>placeholder</code></h4>
<p>이미지가 로딩되고, 인식된 로딩 성능을 향상하는 동안 사용하는 위주자를 지정합니다.</p>
<pre data-lang="jsx"><code>// defaults to empty
&lt;Image placeholder="empty" /&gt;</code></pre>
<ul>
<li><code>empty</code>: 이미지가 로딩되는 동안 위주처가 없습니다.</li>
<li><code>blur</code>: 위주로 이미지의 흐릿한 버전을 사용하십시오. <a href="#/docs/app/api-reference/components/image#blurdataurl">blurDataURL</a> 재산과 함께 사용되어야 합니다.</li>
<li><code>data:image/...</code>: 위주로 데이터 URL을 사용합니다. <a href="https://developer.mozilla.org/docs/Web/HTTP/Basics_of_HTTP/Data_URIs">↗ Data URL</a></li>
</ul>
<p><strong>Examples:</strong></p>
<ul>
<li><code>blur</code> 위주 <a href="https://image-component.nextjs.gallery/placeholder">↗ blur placeholder</a></li>
<li>데이터 URL <code>placeholder</code> prop과 Shimmer 효과 <a href="https://image-component.nextjs.gallery/shimmer">↗ 데이터 URL 위주자 prop에 의한 Shimmer 효과</a></li>
<li><code>blurDataURL</code> 버팀대와 색상 효과 <a href="https://image-component.nextjs.gallery/color">↗ blurDataURL prop과 색상 효과</a></li>
</ul>
<blockquote>
<p><code>placeholder</code> 속성에 대해 자세히 알아보세요. <a href="https://developer.mozilla.org/docs/Web/HTML/Element/img#placeholder">↗ placeholder attribute</a></p>
</blockquote>
<h4 id="blurdataurl"><code>blurDataURL</code></h4>
<p>이미지가 성공적으로 로드하기 전에 위주 이미지로 사용되는 데이터 URL. <a href="#/docs/app/api-reference/components/image#placeholder">placeholder="blur"</a> 속성으로 자동 설정 또는 사용 가능. <a href="https://developer.mozilla.org/docs/Web/HTTP/Basics_of_HTTP/Data_URIs">↗ Data URL</a></p>
<pre data-lang="jsx"><code>&lt;Image placeholder="blur" blurDataURL="..." /&gt;</code></pre>
<p>이미지는 자동으로 확대되고 흐릅니다, 그래서 아주 작은 이미지 (10px 또는 더 적은) 추천됩니다.</p>
<p>자동</p>
<p><code>src</code>이 <code>jpg</code>, <code>png</code>, <code>webp</code> 또는 <code>avif</code> 파일의 정적 가져오기인 경우 <code>blurDataURL</code>는 자동으로 추가되어 이미지가 애니메이션이 아닌 이미지가 추가됩니다.</p>
<p>수동으로 설정</p>
<p>이미지가 동적 또는 원격이라면 <code>blurDataURL</code>을 직접 제공해야 합니다. 하나를 생성하려면 다음을 사용할 수 있습니다.</p>
<ul>
<li><a href="https://png-pixel.com">png-pixel.com과 같은 온라인 도구</a></li>
<li><a href="https://github.com/joe-bell/plaiceholder">Plaiceholder와 같은 라이브러리</a></li>
</ul>
<p>큰 blurDataURL은 성능을 아프릴 수 있습니다. 작고 간단합니다.</p>
<p><strong>Examples:</strong></p>
<ul>
<li>기본 <code>blurDataURL</code> 프로 <a href="https://image-component.nextjs.gallery/placeholder">↗ Default blurDataURL prop</a></li>
<li><code>blurDataURL</code> 버팀대와 색상 효과 <a href="https://image-component.nextjs.gallery/color">↗ blurDataURL prop과 색상 효과</a></li>
</ul>
<h4 id="onload"><code>onLoad</code></h4>
<p>이미지가 완전히 로드되면 호출 된 콜백 함수는 <a href="#/docs/app/api-reference/components/image#placeholder">placeholder</a>가 제거되었습니다.</p>
<pre data-lang="jsx"><code>&lt;Image onLoad={(e) =&gt; console.log(e.target.naturalWidth)} /&gt;</code></pre>
<p>콜백 함수는 <code>target</code>을 참조하는 <code>&lt;img&gt;</code> 요소가 있는 이벤트인 하나 인자로 호출됩니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>onLoad</code>과 같은 props를 사용하여 함수를 수용하고, <a href="https://react.dev/reference/rsc/use-client">클라이언트 컴포넌트</a>를 사용하여 제공된 기능을 직렬화해야 합니다.</p>
</blockquote>
<h4 id="onerror"><code>onError</code></h4>
<p>이미지가 로드에 실패하면 호출된 콜백 함수.</p>
<pre data-lang="jsx"><code>&lt;Image onError={(e) =&gt; console.error(e.target.id)} /&gt;</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>onError</code>과 같은 props를 사용하여 함수를 수용하고, <a href="https://react.dev/reference/rsc/use-client">클라이언트 컴포넌트</a>를 사용하여 제공된 기능을 직렬화해야 합니다.</p>
</blockquote>
<h4 id="unoptimized"><code>unoptimized</code></h4>
<p>이미지가 이미지 최적화 API를 건너면 boolean이 되도록 표현합니다. 이것은 작은 이미지 (1KB 이하), 벡터 이미지 (SVG), 또는 애니메이션 이미지 (GIF)와 같은 최적화에서 혜택을받지 않는 이미지에 유용합니다.</p>
<pre data-lang="js"><code>import Image from 'next/image'

const UnoptimizedImage = (props) =&gt; {
  // Default is false
  return &lt;Image {...props} unoptimized /&gt;
}</code></pre>
<ul>
<li><code>true</code>: 소스 이미지는 <code>src</code>에서 품질, 크기, 또는 형식을 변경하는 대신 제공 될 것입니다.</li>
<li><code>false</code>: 소스 이미지 최적화 될 것입니다.</li>
</ul>
<p>Next.js 12.3.0 이후, 이 프로퍼는 다음 구성으로 <code>next.config.js</code>을 업데이트하여 모든 이미지에 할당될 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    unoptimized: true,
  },
}</code></pre>
<p><code>next.config.js</code>의 대부분의 <code>images</code> 옵션은 내장 이미지 최적화 API를 구성하고 <code>images</code>을 최적화하는 데 적용되지 않습니다. 이것은 <a href="#/docs/app/api-reference/components/image#contentdispositiontype">contentDispositionType</a> 및 <a href="#/docs/app/api-reference/components/image#contentsecuritypolicy">contentSecurityPolicy</a>을 포함합니다.</p>
<h4 id="overridesrc"><code>overrideSrc</code></h4>
<p><code>src</code> 프로퍼를 <code>&lt;Image&gt;</code> 컴포넌트로 제공 할 때 <code>srcset</code> 및 <code>src</code> 속성 모두 <code>&lt;img&gt;</code>의 결과를 자동으로 생성됩니다.</p>
<pre data-lang='jsx title="input.js"'><code>&lt;Image src="/profile.jpg" /&gt;</code></pre>
<pre data-lang='html title="output.html"'><code>&lt;img
  srcset="
    /_next/image?url=%2Fprofile.jpg&amp;w=640&amp;q=75 1x,
    /_next/image?url=%2Fprofile.jpg&amp;w=828&amp;q=75 2x
  "
  src="/_next/image?url=%2Fprofile.jpg&amp;w=828&amp;q=75"
/&gt;</code></pre>
<p>일부 경우에, 생성 된 <code>src</code> 속성이 있고 <code>overrideSrc</code> prop을 사용하여 무시 할 수 없습니다.</p>
<p>예를 들어, <code>&lt;img&gt;</code>에서 <code>&lt;Image&gt;</code>로 기존 웹 사이트를 업그레이드 할 때 이미지 순위 또는 리크롤 방지와 같은 SEO 목적으로 동일한 <code>src</code> 속성을 유지할 수 있습니다.</p>
<pre data-lang='jsx title="input.js"'><code>&lt;Image src="/profile.jpg" overrideSrc="/override.jpg" /&gt;</code></pre>
<pre data-lang='html title="output.html"'><code>&lt;img
  srcset="
    /_next/image?url=%2Fprofile.jpg&amp;w=640&amp;q=75 1x,
    /_next/image?url=%2Fprofile.jpg&amp;w=828&amp;q=75 2x
  "
  src="/override.jpg"
/&gt;</code></pre>
<h4 id="decoding"><code>decoding</code></h4>
<p>다른 콘텐츠 업데이트 또는 제공하지 이전에 이미지를 기다린 경우 브라우저에 힌트.</p>
<pre data-lang="jsx"><code>// Default is async
&lt;Image decoding="async" /&gt;</code></pre>
<ul>
<li><code>async</code>: 비동기적으로 이미지를 해독하고 다른 내용을 완전히 하기 전에 렌더링 할 수 있습니다.</li>
<li><code>sync</code>: 동기화하여 다른 콘텐츠를 가진 원자 발표를 위한 이미지를 해독하십시오.</li>
<li><code>auto</code>: 기본 설정 없음. 브라우저는 가장 좋은 접근 방식을 선택합니다.</li>
</ul>
<blockquote>
<p><code>decoding</code> 속성에 대해 자세히 알아보세요. <a href="https://developer.mozilla.org/docs/Web/HTML/Element/img#decoding">↗ decoding attribute</a></p>
</blockquote>
<h3 id="other-props">다른 버팀대</h3>
<p><code>&lt;Image /&gt;</code> 컴포넌트의 다른 속성은 다음의 예외로 <code>img</code> 요소의 밑으로 전달됩니다.</p>
<ul>
<li><code>srcSet</code>: 대신 장치 크기를 사용하십시오. <a href="#/docs/app/api-reference/components/image#devicesizes">↗ 제품 설명</a></li>
</ul>
<h3 id="deprecated-props">Deprecated props</h3>
<h4 id="onloadingcomplete"><code>onLoadingComplete</code></h4>
<blockquote>
<p><strong>Warning:</strong></p>
<p>다음에서 나타낸다.js 14, 대신 <a href="#/docs/app/api-reference/components/image#onload">onLoad</a>을 사용한다.</p>
</blockquote>
<p>이미지가 완전히 로드되면 호출 된 콜백 함수는 <a href="#/docs/app/api-reference/components/image#placeholder">placeholder</a>가 제거되었습니다.</p>
<p>콜백 함수는 1개의 인수로 호출되며, <code>&lt;img&gt;</code> 요소에 대한 참조가 됩니다.</p>
<pre data-lang="jsx"><code>'use client'

&lt;Image onLoadingComplete={(img) =&gt; console.log(img.naturalWidth)} /&gt;</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>onLoadingComplete</code>과 같은 props를 사용하여 함수를 수용하고, <a href="https://react.dev/reference/rsc/use-client">클라이언트 컴포넌트</a>를 사용하여 제공된 기능을 직렬화해야 합니다.</p>
</blockquote>
<h3 id="configuration-options">구성 옵션</h3>
<p><code>next.config.js</code>의 이미지 컴포넌트를 구성할 수 있습니다. 다음 옵션은 다음과 같습니다.</p>
<h4 id="localpatterns"><code>localPatterns</code></h4>
<p><code>localPatterns</code> 를 사용하여 <code>next.config.js</code> 파일에 이미지를 특정 로컬 경로에서 최적화하고 차단할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    localPatterns: [
      {
        pathname: '/assets/images/**',
        search: '',
      },
    ],
  },
}</code></pre>
<p>위의 예는 <code>next/image</code>의 <code>src</code> 속성을 <code>/assets/images/</code>로 시작해야하며 쿼리 문자열이 없습니다. 다른 경로 최적화에 대한 조건은 <code>400</code> Bad Request Error로 응답됩니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>search</code> 속성을 Omitting하면 악성 행위자가 의도하지 않은 URL을 최적화 할 수 있는 모든 <code>search</code> 매개 변수를 허용합니다. <code>search: '?v=2'</code>과 같은 특정 값을 사용하여 정확한 일치를 보장합니다.</p>
</blockquote>
<h4 id="remotepatterns"><code>remotePatterns</code></h4>
<p><code>remotePatterns</code>을 <code>next.config.js</code> 파일에서 사용하여 특정 외부 경로에서 이미지를 허용하고 다른 모든 사람을 차단합니다. 이것은 계정에서 외부 이미지 만 제공 할 수 있다는 것을 보장합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    remotePatterns: [new URL('https://example.com/account123/**')],
  },
}</code></pre>
<p>객체를 사용하여 <code>remotePatterns</code>을 구성할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'example.com',
        port: '',
        pathname: '/account123/**',
        search: '',
      },
    ],
  },
}</code></pre>
<p>위의 예는 <code>next/image</code>의 <code>src</code> 속성을 <code>https://example.com/account123/</code>로 시작해야하며 쿼리 문자열이 없습니다. 다른 프로토콜, 호스트 이름, 포트 또는 일치 경로는 <code>400</code> Bad Request에 응답합니다.</p>
<p>Wildcard 패턴</p>
<p>Wildcard 패턴은 <code>pathname</code>과 <code>hostname</code> 모두에 사용할 수 있으며 다음 구문이 있습니다.</p>
<ul>
<li><code>*</code>는 단일 경로 세그먼트 또는 하위 도메인과 일치</li>
<li><code>**</code>은 처음부터 끝까지 경로 세그먼트의 수 또는 하위 도메인에 일치합니다. 이 구문은 패턴의 중간에 작동하지 않습니다.</li>
</ul>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.example.com',
        port: '',
        search: '',
      },
    ],
  },
}</code></pre>
<p>이것은 <code>image.example.com</code>과 같은 하위 도메인을 허용합니다. 쿼리 문자열과 사용자 정의 포트는 여전히 차단됩니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>protocol</code>, <code>port</code>, <code>pathname</code>, <code>search</code>를 omitting하면 와일드카드 <code>**</code>가 부재됩니다. 이 경우 악의적인 행위를 허용하기 때문에 의도하지 않은 URL을 최적화 할 수 없습니다.</p>
</blockquote>
<p>Query Strings</p>
<p><code>search</code> 속성을 사용하여 쿼리 문자열을 제한 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.example.com',
        search: '?v=1727111025337',
      },
    ],
  },
}</code></pre>
<p>위의 예는 <code>next/image</code>의 <code>src</code> 속성을 <code>https://assets.example.com</code>로 시작해야하며 정확한 쿼리 문자열 <code>?v=1727111025337</code>를 가지고 있어야 합니다. 다른 프로토콜이나 쿼리 문자열은 <code>400</code> Bad Request에 응답합니다.</p>
<p>리다이렉트로 반응하는 <code>remotePatterns</code>은 리다이렉트 위치에 <code>remotePatterns</code>을 다시 유효하지 않고 리다이렉트로션을 따라 리다이렉트로션을 따라 리다이렉트로션을 하거나 비활성화할 수 있습니다. <a href="#/docs/app/api-reference/components/image#maximumredirects">↗ maximumRedirects</a></p>
<h4 id="loaderfile"><code>loaderFile</code></h4>
<p><code>loaderFile</code>은 Next.js 대신 사용자 정의 이미지 최적화 서비스를 사용할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    loader: 'custom',
    loaderFile: './my/image/loader.js',
  },
}</code></pre>
<p>경로는 프로젝트 루트에 상대해야 합니다. 파일은 URL 문자열을 반환하는 기본 함수를 내보내야 합니다.</p>
<pre data-lang='js title="my/image/loader.js"'><code>'use client'

export default function myImageLoader({ src, width, quality }) {
  return \`https://example.com/\${src}?w=\${width}&amp;q=\${quality || 75}\`
}</code></pre>
<p><strong>Example:</strong></p>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#example-loader-configuration">Custom Image Loader 구성</a></li>
</ul>
<blockquote>
<p>또는 <a href="#/docs/app/api-reference/components/image#loader">loader prop</a>을 사용하여 <code>next/image</code>의 각 인스턴스를 구성할 수 있습니다.</p>
</blockquote>
<h4 id="path"><code>path</code></h4>
<p><code>path</code>은 최적화된 이미지에 대한 <code>next/image</code>가 사용하는 URL을 설정합니다. <code>path</code>의 기본 값은 <code>/_next/image</code>입니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    path: '/my-prefix/_next/image',
  },
}</code></pre>
<p>위 예시로 <code>next/image</code>는 <code>/my-prefix/_next/image?url=...&amp;w=...&amp;q=...</code>와 같은 <code>src</code> 값을 렌더링합니다.</p>
<p><code>path</code>은 다음의 경우 변경하지 않습니다.js는 Image Optimization API를 제공합니다. 서버는 항상 <code>/_next/image</code>에서, 당신이 한 세트를 한 경우에 <a href="#/docs/app/api-reference/config/next-config-js/basePath">basePath</a>로 접힌. Next.js는 <code>basePath</code>를 사용자 정의 <code>path</code>에 추가하지 않습니다. <code>path</code>을 변경할 때, 다음의 앞에 뭔가.js, 역 프록시 또는 CDN과 같은, 같은 <code>path</code>에 <code>/_next/image</code>에 대한 요청을 경로에 같은 쿼리 문자열을 <code>&lt;basePath&gt;/_next/image</code>로 설정하면 <code>basePath</code>. 그렇지 않으면 그 요청은 <code>404</code>를 반환합니다.</p>
<h4 id="devicesizes"><code>deviceSizes</code></h4>
<p><code>deviceSizes</code>은 장치 너비의 Breakpoints 목록을 지정할 수 있습니다. <code>next/image</code> 컴포넌트가 <a href="#/docs/app/api-reference/components/image#sizes">sizes</a> prop을 사용하거나 <a href="#/docs/app/api-reference/components/image#fill">fill</a> prop을 <code>sizes</code>없이 사용하여 사용자의 장치에 맞는 이미지를 보장하는 데 사용됩니다.</p>
<p>구성이 제공되지 않으면 아래 기본값은 다음과 같습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
}</code></pre>
<h4 id="imagesizes"><code>imageSizes</code></h4>
<p><code>imageSizes</code>은 이미지 너비 목록을 지정할 수 있습니다. 이 너비는 이미지 <a href="https://developer.mozilla.org/docs/Web/API/HTMLImageElement/srcset">srcset</a>을 생성하기 위해 사용되는 크기의 전체 배열을 형성하기 위해 장치 크기의 배열과 결합됩니다. <a href="#/docs/app/api-reference/components/image#devicesizes">↗ device sizes</a></p>
<p>구성이 제공되지 않으면 아래 기본값은 다음과 같습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
  },
}</code></pre>
<p><code>imageSizes</code>은 <a href="#/docs/app/api-reference/components/image#sizes">sizes</a> prop을 제공하는 이미지에만 사용됩니다. 이미지가 화면의 전체 너비보다 적습니다. 따라서 <code>imageSizes</code>의 <code>sizes</code>는 <code>deviceSizes</code>의 가장 작은 크기보다 작아야합니다.</p>
<h4 id="qualities"><code>qualities</code></h4>
<p><code>qualities</code>은 이미지 품질 값을 지정할 수 있습니다.</p>
<p>구성이 제공되지 않으면 아래 기본값은 다음과 같습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    qualities: [75],
  },
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>이 필드는 다음으로 시작해야 합니다.js 16 제한없이 액세스 할 수 있기 때문에 악성 행위가 의도보다 더 많은 품질을 최적화 할 수 있습니다.</p>
</blockquote>
<p>다음과 같은 수당에 더 많은 이미지 특성을 추가 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    qualities: [25, 50, 75, 100],
  },
}</code></pre>
<p>위의 예에서, 4 개의 자질만 허용됩니다. 25, 50, 75 및 100.</p>
<p><a href="#/docs/app/api-reference/components/image#quality">quality</a> prop이 배열에 값을 일치하지 않는 경우, 가장 가까운 허용 값은 사용됩니다.</p>
<p>REST API가 직접 방문한 경우 이 배열의 값과 일치하지 않는 품질로 서버는 400 Bad Request 응답을 반환합니다.</p>
<h4 id="formats"><code>formats</code></h4>
<p><code>formats</code>은 <code>formats</code>의 목록을 사용할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    // Default
    formats: ['image/webp'],
  },
}</code></pre>
<p>Next.js는 가장 출력 형식을 결정하기 위해 요청의 <code>Accept</code> 헤더를 통해 브라우저의 지원 이미지 형식을 자동으로 감지합니다.</p>
<p><code>Accept</code> 헤더가 구성된 형식 중 하나 이상 일치하면, 배열의 첫 번째 일치가 사용됩니다. 따라서, 배열 순서는 사정합니다. 일치가 없다면 (또는 소스 이미지는 애니메이션), 원본 이미지의 형식을 사용합니다.</p>
<p>브라우저가 AVIF를 지원하지 않는 경우, src 이미지의 원본 형식으로 삭제할 AVIF 지원을 활성화할 수 있습니다. <a href="https://caniuse.com/avif">↗ does not support AVIF</a></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    formats: ['image/avif'],
  },
}</code></pre>
<p>AVIF와 WebP 형식을 함께 사용할 수 있습니다. AVIF는 브라우저를 위해 웹P를 fallback으로 지원할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>WebP를 사용하는 것이 가장 좋습니다.</li>
<li>AVIF는 일반적으로 50 %가 더 이상 인코딩하지만 WebP와 비교하여 20 %를 압축합니다. 이것은 이미지가 요청 된 첫 번째 시간임을 의미합니다. 일반적으로 느리게되지만 캐시 된 후속 요청은 빠릅니다.</li>
<li>여러 형식을 사용할 때 Next.js는 각 형식을 별도로 캐시합니다. 이 수단은 단일 포맷을 사용하여 비교된 저장 요구 사항을 증가, 이미지의 AVIF 및 WebP 버전은 다른 브라우저 지원에 저장됩니다.</li>
<li>Proxy/CDN 를 다음의 앞에 Proxy/CDN 를 가지고 있다면, <code>Accept</code> 헤더를 전달하기 위해 프록시를 구성해야 합니다.</li>
</ul>
</blockquote>
<h4 id="minimumcachettl"><code>minimumCacheTTL</code></h4>
<p><code>minimumCacheTTL</code>은 최적화된 이미지에 대한 초에 실시간 (TTL)을 구성할 수 있습니다. 많은 경우, 파일 내용을 자동으로 해시 할 수 있는 정적 이미지 가져 오기를 사용하는 것이 더 좋으며 긴 <code>immutable</code> <code>Cache-Control</code> 헤더로 이미지를 캐시합니다. <a href="#/docs/app/getting-started/images#local-images">↗ Static Image Import</a></p>
<p>구성이 제공되지 않으면 아래 기본값은 사용됩니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    minimumCacheTTL: 14400, // 4 hours
  },
}</code></pre>
<p>TTL을 증가시키고, 유효성 및 잠재적으로 더 낮은 비용을 줄일 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    minimumCacheTTL: 2678400, // 31 days
  },
}</code></pre>
<p>최적화된 이미지의 만료(또는 최대 나이)는 <code>minimumCacheTTL</code> 또는 상류 이미지 <code>Cache-Control</code> 헤더로 정의되어 더 큰 것입니다.</p>
<p>이미지 당 캐싱 동작을 변경하려면 <a href="#/docs/app/api-reference/config/next-config-js/headers">headers</a>을 구성하여 업스트림 이미지에 <code>Cache-Control</code> 헤더를 설정할 수 있습니다 (예 : <code>/some-asset.jpg</code>, <code>/_next/image</code> 자체가 아닙니다).</p>
<p>이 시간에 캐시를 잘못 유효하지 않은 메커니즘이 없습니다, 그래서 <code>minimumCacheTTL</code> 낮은 유지에 가장 좋은. 그렇지 않으면 <a href="#/docs/app/api-reference/components/image#src">src</a> 버팀대를 수동으로 변경하거나 캐시 된 파일 <code>&lt;distDir&gt;/cache/images</code>을 삭제해야 합니다.</p>
<h4 id="disablestaticimages"><code>disableStaticImages</code></h4>
<p><code>disableStaticImages</code>은 정적 이미지 가져 오기를 비활성화 할 수 있습니다.</p>
<p>기본 동작을 통해 <code>import icon from './icon.png'</code>과 같은 정적 파일을 가져와 <code>src</code> 속성에 전달할 수 있습니다. 일부 경우에, 당신은 다른 플러그인과 충돌이 서로 다른 기능을 비활성화 할 수 있습니다.</p>
<p><code>next.config.js</code> 내부의 정적 이미지 가져 오기를 비활성화 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    disableStaticImages: true,
  },
}</code></pre>
<h4 id="maximumredirects"><code>maximumRedirects</code></h4>
<p>기본 이미지 최적화 로더는 로컬 또는 원격 이미지를 최대 3 번 끌어낼 때 HTTP 리디렉션을 따를 것입니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    maximumRedirects: 3,
  },
}</code></pre>
<p>귀하의 편의를 위해,이 리디렉션은 <a href="#/docs/app/api-reference/components/image#remotepatterns">remotePatterns</a>를 만족할 필요가 없습니다.</p>
<p>이미지를 읽을 때 리다이렉트의 수를 구성할 수 있습니다. <code>0</code>의 값을 리다이렉트로 설정하면 됩니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    maximumRedirects: 0,
  },
}</code></pre>
<h4 id="maximumdiskcachesize"><code>maximumDiskCacheSize</code></h4>
<p>기본 이미지 최적화 로더는 디스크에 최적화된 이미지를 작성하므로 이후 요청은 디스크 캐시에서 더 빨리 제공 할 수 있습니다.</p>
<p>바이트에서 최대 디스크 캐시 크기를 구성할 수 있습니다. 예를 들어 500 MB:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    maximumDiskCacheSize: 500_000_000,
  },
}</code></pre>
<p><code>0</code> 값 설정으로 디스크 캐시를 완전히 비활성화 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    maximumDiskCacheSize: 0,
  },
}</code></pre>
<p>값이 설정되지 않으면 기본 동작은 시작 중에 현재 사용 가능한 디스크 공간을 확인하고 50%를 사용하십시오.</p>
<p>디스크 캐시가 구성 크기를 초과하면, 최근 사용 된 최적화 된 이미지는 캐시가 제한이 다시 제한 될 때까지 삭제됩니다.</p>
<p>대신, 당신은 최대DiskCacheSize 구성을 무시할 캐시 헤더를 사용하여 자신의 캐시 핸들러를 구현할 수 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath">↗ cacheHandler</a></p>
<h4 id="maximumresponsebody"><code>maximumResponseBody</code></h4>
<p>기본 이미지 최적화 로더는 최대 50MB의 크기로 소스 이미지를 끌어올릴 것입니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    maximumResponseBody: 50_000_000,
  },
}</code></pre>
<p>소스 이미지가 작을 경우, 5MB와 같은 작은 값으로 이 작업을 줄이기 위해 메모리 제약 서버를 보호 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    maximumResponseBody: 5_000_000,
  },
}</code></pre>
<h4 id="dangerouslyallowlocalip"><code>dangerouslyAllowLocalIP</code></h4>
<p>개인 네트워크의 Next.js를 자체 호스팅 할 때 드문 경우 동일한 네트워크의 로컬 IP 주소에서 이미지를 최적화 할 수 있습니다. 이 기능은 사용자의 내부 네트워크에 대한 액세스를 접근할 수 있기 때문에 대부분의 사용자에게 권장되지 않습니다.</p>
<p>기본적으로 값은 false입니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    dangerouslyAllowLocalIP: false,
  },
}</code></pre>
<p>로컬 네트워크에서 다른 곳에서 호스팅되는 원격 이미지를 최적화해야 하는 경우, 값을 true로 설정할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    dangerouslyAllowLocalIP: true,
  },
}</code></pre>
<p>이것은 분할 호르몬 DNS를 가진 VPC에 Next.js를 호스팅할 때 필요한 것이고, 당신은 상태 400 나쁜 요구를 받게 됩니다.만 하면 SSRF 위험을 이해할 수 있습니다.</p>
<h4 id="dangerouslyallowsvg"><code>dangerouslyAllowSVG</code></h4>
<p>Next.js는 SVG 이미지를 재사이즈 또는 압축하지 않습니다. SVG는 벡터 형식이며, 브라우저는 품질을 잃지 않고 이미지를 크기를 조정할 수 있습니다. 서버 측 래스터화가 필요하지 않습니다.</p>
<p>SVG는 HTML/CSS와 같은 기능을 가지고 있으며 인라인 <code>&lt;script&gt;</code> 태그에 대한 지원을 포함하여. 기본적으로 <a href="#/docs/app/api-reference/components/image#loader">loader</a>를 사용하는 이미지 최적화 API는 애플리케이션과 같은 도메인을 통해 이미지를 제공합니다. 비신뢰되지 않은 SVG가 애플리케이션의 기원으로 제공되면 적절한 <a href="#/docs/app/api-reference/components/image#contentdispositiontype">contentDispositionType</a> 및 콘텐츠 보안 정책 (CSP) 헤더없이 취약점을 소개 할 수 있습니다. <a href="#/docs/app/api-reference/components/image#contentsecuritypolicy">↗ Content Security Policy (CSP)</a></p>
<p><code>dangerouslyAllowSVG</code>을 사용하는 대신 <a href="#/docs/app/api-reference/components/image#unoptimized">unoptimized</a> prop을 사용하여 <a href="#/docs/app/api-reference/components/image#src">src</a> prop이 SVG를 사용하는 것이 좋습니다. <code>src</code>가 <code>".svg"</code>로 끝나는 경우 자동으로 발생합니다.</p>
<pre data-lang="jsx"><code>&lt;Image src="/my-image.svg" unoptimized /&gt;</code></pre>
<p>이 이미지 최적화 API를 건너 소스에서 SVG를 직접 제공합니다.</p>
<p><a href="#/docs/app/api-reference/components/image#unoptimized">unoptimized</a>을 사용할 때 Next.js는 도메인을 통해 원격 위탁 이미지가 없다는 것을 주장하지 않습니다. 이는 동일한 리긴 정책 때문에 XSS 위험을 감소시킵니다. 자신의 도메인에서 신뢰할 수없는 SVGs를 제공하지 않아야합니다. <a href="https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS">↗ XSS risks</a> <a href="https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy">↗ same-origin policies</a></p>
<p><a href="#/docs/app/api-reference/components/image#unoptimized">unoptimized</a> prop을 사용하지 않고 위험을 이해하지 못할 경우, SVG pass-through를 <code>dangerouslyAllowSVG: true</code>로 이미지 최적화 API로 활성화할 수 있습니다. SVGs는 변경 없이 도메인을 통해 발음됩니다.</p>
<p><code>dangerouslyAllowSVG</code>을 사용할 때 기본 <code>contentDispositionType: 'attachment'</code>를 사용하여 브라우저를 강제로 유지하고, 기본 <a href="#/docs/app/api-reference/components/image#contentsecuritypolicy">contentSecurityPolicy</a>을 사용하여 실행중인 이미지에 내장 된 스크립트를 방지하는 것이 좋습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    dangerouslyAllowSVG: true,
  },
}</code></pre>
<p><code>dangerouslyAllowSVG</code>의 기본 값은 <code>false</code>입니다.</p>
<h4 id="contentdispositiontype"><code>contentDispositionType</code></h4>
<p><code>contentDispositionType</code>은 <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Disposition">Content-Disposition</a> 헤더를 구성할 수 있습니다.</p>
<p>기본 값은 브라우저를 강제하는 <code>attachment</code>이며, 직접 방문할 때 이미지를 다운로드합니다. API가 임의의의 원격 이미지를 제공 할 수 있기 때문에 <a href="#/docs/app/api-reference/components/image#dangerouslyallowsvg">dangerouslyAllowSVG</a>가 실제로 중요한 경우 특히 중요합니다.</p>
<p><code>inline</code>을 선택적으로 구성할 수 있습니다. 브라우저를 사용하여 이미지를 직접 방문할 때 이미지를 렌더링할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    contentDispositionType: 'inline',
  },
}</code></pre>
<p>이 옵션은 이미지 최적화 API에만 적용되며, <a href="#/docs/app/api-reference/components/image#unoptimized">unoptimized</a> 이미지 또는 이미지에 사용자 지정 <a href="#/docs/app/api-reference/components/image#loader">loader</a>를 사용하여 적용되지 않습니다.</p>
<h4 id="contentsecuritypolicy"><code>contentSecurityPolicy</code></h4>
<p><code>contentSecurityPolicy</code>은 <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP">Content-Security-Policy</a> 헤더를 이미지로 구성할 수 있습니다.</p>
<p>기본값은 SVG 파일이 <a href="#/docs/app/api-reference/components/image#contentdispositiontype">contentDispositionType: 'attachment'</a> 없이 직접 방문한 경우 executing 스크립트에서 위험한 AllowSVG로 제공된 것을 방지합니다. <a href="#/docs/app/api-reference/components/image#dangerouslyallowsvg">↗ dangerouslyAllowSVG</a></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;", // default value
  },
}</code></pre>
<p>예를 들어, 이미지, 스타일, 글꼴과 같은 다른 리소스를 제한하는 예를 들어, 더 엄격한 정책을 구성할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    contentSecurityPolicy:
      "default-src 'self'; script-src 'none'; frame-src 'none'; sandbox;",
  },
}</code></pre>
<p>이 옵션은 이미지 최적화 API에만 적용되며, <a href="#/docs/app/api-reference/components/image#unoptimized">unoptimized</a> 이미지 또는 이미지에 사용자 지정 <a href="#/docs/app/api-reference/components/image#loader">loader</a>를 사용하여 적용되지 않습니다.</p>
<h3 id="deprecated-configuration-options">Deprecated 구성 옵션</h3>
<h4 id="domains"><code>domains</code></h4>
<blockquote>
<p><strong>Warning:</strong></p>
<p>Next.js 14 이후의 Deprecated는 엄격한 <a href="#/docs/app/api-reference/components/image#remotepatterns">remotePatterns</a>의 호의로 악성 사용자로부터 애플리케이션을 보호하기 위해.</p>
</blockquote>
<p><a href="#/docs/app/api-reference/components/image#remotepatterns">remotePatterns</a>과 마찬가지로 <code>domains</code> 구성은 외부 이미지의 허용된 hostnames 목록을 제공 할 수 있습니다. 그러나 <code>domains</code> 구성은 와일드 카드 패턴 매칭을 지원하지 않으며 프로토콜, 포트 또는 패스명 제한이 없습니다.</p>
<p>대부분의 원격 이미지 서버는 여러 개의 열거 사이에 공유되므로 의도한 이미지만 최적화되도록 <code>remotePatterns</code>을 사용하는 것이 더 안전합니다.</p>
<p><code>next.config.js</code> 파일에 <code>domains</code> 속성의 예입니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    domains: ['assets.acme.com'],
  },
}</code></pre>
<h2 id="functions">함수</h2>
<h3 id="getimageprops"><code>getImageProps</code></h3>
<p><code>getImageProps</code> 기능은 <code>&lt;img&gt;</code> 요소로 전달 될 props를 얻을 수 있으며 다른 컴포넌트, 스타일, 캔버스 등을 전달합니다.</p>
<pre data-lang="jsx"><code>import { getImageProps } from 'next/image'

const { props } = getImageProps({
  src: 'https://example.com/image.jpg',
  alt: 'A scenic mountain view',
  width: 1200,
  height: 800,
})

function ImageWithCaption() {
  return (
    &lt;figure&gt;
      &lt;img {...props} /&gt;
      &lt;figcaption&gt;A scenic mountain view&lt;/figcaption&gt;
    &lt;/figure&gt;
  )
}</code></pre>
<p>또한 React <code>useState()</code>을 호출하지 않도록 성능이 향상 될 수 있지만 <a href="#/docs/app/api-reference/components/image#placeholder">placeholder</a>가 제거되지 않을 때 <code>placeholder</code> prop과 함께 사용할 수 없습니다.</p>
<h2 id="known-browser-bugs">Known 브라우저 버그</h2>
<p>이 다음 / 이미지 컴포넌트는 Safari 15.4 이전에 오래된 브라우저에 대한 eager 로딩으로 삭제 할 수 있는 브라우저 기본 지연 로딩을 사용합니다. 블러 업 위너를 사용할 때, Safari 12 이전 브라우저는 빈 위너로 삭제됩니다. 자동의 너비/높이로 스타일링을 사용하면, Safari 15 이전에 이전 브라우저에서 레이아웃 이동을 발생시킬 수 있으므로 측면 비율을 보존하지 않습니다. 자세한 내용은 MDN 비디오를 참조하십시오. <a href="https://caniuse.com/loading-lazy-attr">↗ lazy loading</a> <a href="https://web.dev/cls/">↗ Layout Shift</a> <a href="https://caniuse.com/mdn-html_elements_img_aspect_ratio_computed_from_attributes">↗ preserve the aspect ratio</a> <a href="https://www.youtube.com/watch?v=4-d_SoCHeWE">↗ this MDN video</a></p>
<ul>
<li><a href="https://bugs.webkit.org/show_bug.cgi?id=243601">Safari 15 - 16.3</a>는 로딩 중에 회색 경계를 표시합니다. Safari 16.4는이 문제를 해결합니다. 가능한 솔루션 : <a href="https://webkit.org/blog/13966/webkit-features-in-safari-16-4/#:~:text=Now%20in%20Safari%2016.4%2C%20a%20gray%20line%20no%20longer%20appears%20to%20mark%20the%20space%20where%20a%20lazy%2Dloaded%20image%20will%20appear%20once%20it%E2%80%99s%20been%20loaded.">↗ fixed this issue</a><ul>
<li>CSS <code>@supports (font: -apple-system-body) and (-webkit-appearance: none) { img[loading="lazy"] { clip-path: inset(0.6px) } }</code> 사용</li>
<li>이미지가 접히면 <a href="#/docs/app/api-reference/components/image#loading">loading="eager"</a>을 사용하십시오.</li>
</ul>
</li>
<li><a href="https://bugzilla.mozilla.org/show_bug.cgi?id=1556156">Firefox 67+</a>는 로딩 중에 흰색 배경을 표시합니다. 가능한 솔루션:<ul>
<li>지원 <a href="#/docs/app/api-reference/components/image#formats">AVIF formats</a></li>
<li><a href="#/docs/app/api-reference/components/image#placeholder">placeholder</a> 사용</li>
</ul>
</li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="styling-images">Styling 이미지</h3>
<p>이미지 컴포넌트는 정상적인 <code>&lt;img&gt;</code> 요소를 스타일링과 유사하지만, 마음에서 유지하기위한 몇 가지 지침이 있습니다.</p>
<p><code>className</code> 또는 <code>styled-jsx</code>는 아닙니다. 대부분의 경우 <code>className</code> prop을 사용하는 것이 좋습니다. 이것은 가져온 <a href="#/docs/app/getting-started/css">CSS Module</a>, <a href="#/docs/app/getting-started/css#global-css">global stylesheet</a> 등이 될 수 있습니다.</p>
<pre data-lang="jsx"><code>import styles from './styles.module.css'

export default function MyImage() {
  return &lt;Image className={styles.image} src="/my-image.png" alt="My Image" /&gt;
}</code></pre>
<p>인라인 스타일을 할당하는 <code>style</code> prop도 사용할 수 있습니다.</p>
<pre data-lang="jsx"><code>export default function MyImage() {
  return (
    &lt;Image style={{ borderRadius: '8px' }} src="/my-image.png" alt="My Image" /&gt;
  )
}</code></pre>
<p><code>fill</code>을 사용할 때, 부모 요소는 <code>position: relative</code>, <code>fixed</code> 또는 <code>absolute</code>과 함께 배치해야 합니다. 이미지 자체는 <code>position: absolute</code>를 사용하므로 가장 가까운 조상에 대한 크기입니다.</p>
<pre data-lang="jsx"><code>&lt;div style={{ position: 'relative' }}&gt;
  &lt;Image fill src="/my-image.png" alt="My Image" /&gt;
&lt;/div&gt;</code></pre>
<p>현재 컴포넌트에 따라 <a href="#/docs/app/guides/css-in-js">styled-jsx</a>를 사용할 수 없습니다 (<code>global</code>)로 스타일을 표시하지 않는 경우).</p>
<h3 id="responsive-images-with-a-static-export">정적 내보내기을 가진 책임있는 이미지</h3>
<p>정적 이미지를 가져올 때, Next.js는 파일에 따라 너비와 높이를 자동으로 설정합니다. 스타일 설정으로 이미지의 반응을 만들 수 있습니다.</p>
<p><img alt="Responsive image filling the width and height of its parent container" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/responsive-image.png"/></p>
<pre data-lang="jsx"><code>import Image from 'next/image'
import mountains from '../public/mountains.jpg'

export default function Responsive() {
  return (
    &lt;div style={{ display: 'flex', flexDirection: 'column' }}&gt;
      &lt;Image
        alt="Mountains"
        // Importing an image will
        // automatically set the width and height
        src={mountains}
        sizes="100vw"
        // Make the image display full width
        // and preserve its aspect ratio
        style={{
          width: '100%',
          height: 'auto',
        }}
      /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h3 id="responsive-images-with-a-remote-url">원격 URL을 가진 책임 이미지</h3>
<p>소스 이미지가 동적 또는 원격 URL이라면, Next.js가 종횡비를 계산할 수 있도록 너비와 높이 버팀목을 제공해야 합니다.</p>
<pre data-lang='jsx title="components/page.js"'><code>import Image from 'next/image'

export default function Page({ photoUrl }) {
  return (
    &lt;Image
      src={photoUrl}
      alt="Picture of the author"
      sizes="100vw"
      style={{
        width: '100%',
        height: 'auto',
      }}
      width={500}
      height={300}
    /&gt;
  )
}</code></pre>
<p>그것을 시도:</p>
<ul>
<li><a href="https://image-component.nextjs.gallery/responsive">viewport에 대한 이미지 응답 데모</a></li>
</ul>
<h3 id="responsive-image-with-fill"><code>fill</code>과 책임감 있는 이미지</h3>
<p>이미지의 측면 비율을 모르는 경우 <code>objectFit</code> prop과 <a href="#/docs/app/api-reference/components/image#fill">fill prop</a>을 <code>cover</code>로 추가할 수 있습니다. 이것은 <code>fill</code>의 전체 폭의 부모 컨테이너를 만들 것입니다.</p>
<p><img alt="Grid of images filling parent container width" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/fill-container.png"/></p>
<pre data-lang="jsx"><code>import Image from 'next/image'
import mountains from '../public/mountains.jpg'

export default function Fill() {
  return (
    &lt;div
      style={{
        display: 'grid',
        gridGap: '8px',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, auto))',
      }}
    &gt;
      &lt;div style={{ position: 'relative', width: '400px' }}&gt;
        &lt;Image
          alt="Mountains"
          src={mountains}
          fill
          sizes="(min-width: 808px) 50vw, 100vw"
          style={{
            objectFit: 'cover', // cover, contain, none
          }}
        /&gt;
      &lt;/div&gt;
      {/* And more images in the grid... */}
    &lt;/div&gt;
  )
}</code></pre>
<h3 id="background-image">배경 이미지</h3>
<p><code>fill</code> prop을 사용하여 이미지 표지 전체 화면 영역을:</p>
<p><img alt="Background image taking full width and height of page" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/background-image.png"/></p>
<pre data-lang="jsx"><code>import Image from 'next/image'
import mountains from '../public/mountains.jpg'

export default function Background() {
  return (
    &lt;Image
      alt="Mountains"
      src={mountains}
      placeholder="blur"
      quality={100}
      fill
      sizes="100vw"
      style={{
        objectFit: 'cover',
      }}
    /&gt;
  )
}</code></pre>
<p>다양한 스타일로 사용되는 이미지 컴포넌트의 예시에는 이미지 컴포넌트 데모를 참조하십시오. <a href="https://image-component.nextjs.gallery">↗ Image Component Demo</a></p>
<h3 id="remote-images">먼 이미지</h3>
<p>원격 이미지를 사용하려면 <code>src</code> 속성은 URL 문자열이어야합니다.</p>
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
<p>Next.js는 빌드 과정에서 원격 파일에 액세스하지 않기 때문에 <a href="#/docs/app/api-reference/components/image#width-and-height">width</a>, <a href="#/docs/app/api-reference/components/image#width-and-height">height</a> 및 옵션 <a href="#/docs/app/api-reference/components/image#blurdataurl">blurDataURL</a> 버퍼를 수동으로 제공해야 합니다.</p>
<p><code>width</code> 및 <code>height</code> 속성은 이미지의 올바른 측면 비율을 삽입하고 이미지 로딩에서 레이아웃 이동을 방지하기 위해 사용됩니다. <code>width</code> 및 <code>height</code>는 이미지 파일의 렌더링 크기를 결정하지 않습니다.</p>
<p>안전하게 이미지를 최적화할 수 있도록 <code>next.config.js</code>에서 지원되는 URL 패턴 목록을 정의합니다. 악의적 인 사용을 방지 할 수 있는 것과 같은 특정한 것. 예를 들어, 다음 구성은 특정 AWS S3 버킷에서 이미지를 허용한다.</p>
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
<h3 id="theme-detection">테마 감지</h3>
<p>빛과 어두운 모드에 대한 다른 이미지를 표시하려면 두 개의 <code>&lt;Image&gt;</code> 컴포넌트를 감싸고 CSS 미디어 쿼리에 따라 올바른 것을 알 수 있습니다.</p>
<pre data-lang='css title="components/theme-image.module.css"'><code>.imgDark {
  display: none;
}

@media (prefers-color-scheme: dark) {
  .imgLight {
    display: none;
  }
  .imgDark {
    display: unset;
  }
}</code></pre>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="components/theme-image.tsx"'><code>import styles from './theme-image.module.css'
import Image, { ImageProps } from 'next/image'

type Props = Omit&lt;ImageProps, 'src' | 'preload' | 'loading'&gt; &amp; {
  srcLight: string
  srcDark: string
}

const ThemeImage = (props: Props) =&gt; {
  const { srcLight, srcDark, ...rest } = props

  return (
    &lt;&gt;
      &lt;Image {...rest} src={srcLight} className={styles.imgLight} /&gt;
      &lt;Image {...rest} src={srcDark} className={styles.imgDark} /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="components/theme-image.js"'><code>import styles from './theme-image.module.css'
import Image from 'next/image'

const ThemeImage = (props) =&gt; {
  const { srcLight, srcDark, ...rest } = props

  return (
    &lt;&gt;
      &lt;Image {...rest} src={srcLight} className={styles.imgLight} /&gt;
      &lt;Image {...rest} src={srcDark} className={styles.imgDark} /&gt;
    &lt;/&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>loading="lazy"</code>의 기본 동작은 올바른 이미지만 로드된다는 것을 보장합니다. <code>preload</code> 또는 <code>loading="eager"</code>를 사용하지 않고 이미지가 로드될 수 있기 때문입니다. 대신 <a href="https://developer.mozilla.org/docs/Web/API/HTMLImageElement/fetchPriority">fetchPriority="high"</a>를 사용할 수 있습니다.</p>
</blockquote>
<p>그것을 시도:</p>
<ul>
<li><a href="https://image-component.nextjs.gallery/theme">데모 빛 / 어두운 모드 테마 감지</a></li>
</ul>
<h3 id="art-direction">예술 방향</h3>
<p>모바일 및 데스크톱에 대한 다른 이미지를 표시하려면 때때로 <a href="https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images#art_direction">Art Direction</a>라고하면 <code>src</code>, <code>width</code>, <code>height</code> 및 <code>quality</code>가 <code>getImageProps()</code>로 나타낼 수 있습니다.</p>
<pre data-lang='jsx title="app/page.js"'><code>import { getImageProps } from 'next/image'

export default function Home() {
  const common = { alt: 'Art Direction Example', sizes: '100vw' }
  const {
    props: { srcSet: desktop },
  } = getImageProps({
    ...common,
    width: 1440,
    height: 875,
    quality: 80,
    src: '/desktop.jpg',
  })
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({
    ...common,
    width: 750,
    height: 1334,
    quality: 70,
    src: '/mobile.jpg',
  })

  return (
    &lt;picture&gt;
      &lt;source media="(min-width: 1000px)" srcSet={desktop} /&gt;
      &lt;source media="(min-width: 500px)" srcSet={mobile} /&gt;
      &lt;img {...rest} style={{ width: '100%', height: 'auto' }} /&gt;
    &lt;/picture&gt;
  )
}</code></pre>
<h3 id="background-css">배경 CSS</h3>
<p><code>srcSet</code> 문자열을 <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/image/image-set">image-set()</a> CSS 함수로 변환하여 배경 이미지를 최적화할 수 있습니다.</p>
<pre data-lang='jsx title="app/page.js"'><code>import { getImageProps } from 'next/image'

function getBackgroundImage(srcSet = '') {
  const imageSet = srcSet
    .split(', ')
    .map((str) =&gt; {
      const [url, dpi] = str.split(' ')
      return \`url("\${url}") \${dpi}\`
    })
    .join(', ')
  return \`image-set(\${imageSet})\`
}

export default function Home() {
  const {
    props: { srcSet },
  } = getImageProps({ alt: '', width: 128, height: 128, src: '/img.png' })
  const backgroundImage = getBackgroundImage(srcSet)
  const style = { height: '100vh', width: '100vw', backgroundImage }

  return (
    &lt;main style={style}&gt;
      &lt;h1&gt;Hello World&lt;/h1&gt;
    &lt;/main&gt;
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
<td><code>v16.1.7</code></td>
<td><code>maximumDiskCacheSize</code> 구성 추가.</td>
</tr>
<tr>
<td><code>v16.1.2</code></td>
<td><code>maximumResponseBody</code> 구성 추가.</td>
</tr>
<tr>
<td><code>v16.0.0</code></td>
<td><code>qualities</code> 기본 구성은 <code>[75]</code>로 변경, <code>preload</code> prop 추가, <code>priority</code> prop deprecated, <code>dangerouslyAllowLocalIP</code> config add, <code>maximumRedirects</code> config add.</td>
</tr>
<tr>
<td><code>v15.3.0</code></td>
<td><code>remotePatterns</code> <code>URL</code> 객체의 배열에 대한 지원 추가.</td>
</tr>
<tr>
<td><code>v15.0.0</code></td>
<td><code>contentDispositionType</code> 구성은 <code>attachment</code>로 변경됩니다.</td>
</tr>
<tr>
<td><code>v14.2.23</code></td>
<td><code>qualities</code> 구성 추가.</td>
</tr>
<tr>
<td><code>v14.2.15</code></td>
<td><code>decoding</code> prop 추가 및 <code>localPatterns</code> 구성 추가.</td>
</tr>
<tr>
<td><code>v14.2.14</code></td>
<td><code>remotePatterns.search</code> prop 추가.</td>
</tr>
<tr>
<td><code>v14.2.0</code></td>
<td><code>overrideSrc</code> prop 추가.</td>
</tr>
<tr>
<td><code>v14.1.0</code></td>
<td><code>getImageProps()</code>는 안정되어 있습니다.</td>
</tr>
<tr>
<td><code>v14.0.0</code></td>
<td><code>onLoadingComplete</code> prop 및 <code>domains</code> 구성이 나타났습니다.</td>
</tr>
<tr>
<td><code>v13.4.14</code></td>
<td>data:/images에 대한 <code>placeholder</code> prop 지원:...</td>
</tr>
<tr>
<td><code>v13.2.0</code></td>
<td><code>contentDispositionType</code> 구성 추가.</td>
</tr>
<tr>
<td><code>v13.0.6</code></td>
<td><code>ref</code> prop 추가.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>next/image</code> 가져 오기는 <code>next/legacy/image</code>로 이름을 변경했습니다. <code>next/future/image</code> 가져 오기는 <code>next/image</code>로 이름을 변경했습니다. codemod는 안전하게 사용할 수 있으며, 가져오기을 자동으로 변경할 수 있습니다. <code>&lt;span&gt;</code> 래퍼 제거. <code>layout</code>, <code>objectFit</code>, <code>objectPosition</code>, <code>lazyBoundary</code>, <code>lazyRoot</code>는 제거했습니다. <code>alt</code>은 필가져오기니다. <code>onLoadingComplete</code>은 <code>img</code> 요소에 대한 참조를받습니다. 내장 로더 구성 제거. <a href="#/docs/app/guides/upgrading/codemods#next-image-to-legacy-image">↗ codemod is available</a></td>
</tr>
<tr>
<td><code>v12.3.0</code></td>
<td><code>remotePatterns</code> 및 <code>unoptimized</code> 구성이 안정적입니다.</td>
</tr>
<tr>
<td><code>v12.2.0</code></td>
<td>실험 <code>remotePatterns</code> 및 실험 <code>unoptimized</code> 구성 추가. <code>layout="raw"</code> 제거.</td>
</tr>
<tr>
<td><code>v12.1.1</code></td>
<td><code>style</code> prop 추가. <code>layout="raw"</code>에 대한 실험 지원 추가.</td>
</tr>
<tr>
<td><code>v12.1.0</code></td>
<td><code>dangerouslyAllowSVG</code> 및 <code>contentSecurityPolicy</code> 구성 추가.</td>
</tr>
<tr>
<td><code>v12.0.9</code></td>
<td><code>lazyRoot</code> prop 추가.</td>
</tr>
<tr>
<td><code>v12.0.0</code></td>
<td><code>formats</code> 구성 추가.&lt;br /&gt;AVIF 지원 추가.&lt;br /&gt;Wrapper <code>&lt;div&gt;</code> <code>&lt;span&gt;</code>로 변경.</td>
</tr>
<tr>
<td><code>v11.1.0</code></td>
<td><code>onLoadingComplete</code> 및 <code>lazyBoundary</code>는 추가했습니다.</td>
</tr>
<tr>
<td><code>v11.0.0</code></td>
<td>정적 가져오기에 대한 <code>src</code> 버팀대 지원.&lt;br /&gt;<code>placeholder</code> 버팀대 추가.&lt;br /&gt;<code>blurDataURL</code> 버팀대 추가.</td>
</tr>
<tr>
<td><code>v10.0.5</code></td>
<td><code>loader</code> prop 추가.</td>
</tr>
<tr>
<td><code>v10.0.1</code></td>
<td><code>layout</code> prop 추가.</td>
</tr>
<tr>
<td><code>v10.0.0</code></td>
<td><code>next/image</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>The Next.js Image component extends the HTML <code>&lt;img&gt;</code> element for automatic image optimization.</p>
<pre data-lang='jsx title="app/page.js"'><code>import Image from 'next/image'

export default function Page() {
  return (
    &lt;Image
      src="/profile.png"
      width={500}
      height={500}
      alt="Picture of the author"
    /&gt;
  )
}</code></pre>
<h2 id="reference">Reference</h2>
<h3 id="props">Props</h3>
<p>The following props are available:</p>
<table>
<thead>
<tr>
<th>Prop</th>
<th>Example</th>
<th>Type</th>
<th>Status</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/components/image#src"><code>src</code></a></td>
<td><code>src="/profile.png"</code></td>
<td>String</td>
<td>Required</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#alt"><code>alt</code></a></td>
<td><code>alt="Picture of the author"</code></td>
<td>String</td>
<td>Required</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#width-and-height"><code>width</code></a></td>
<td><code>width={500}</code></td>
<td>Integer (px)</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#width-and-height"><code>height</code></a></td>
<td><code>height={500}</code></td>
<td>Integer (px)</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#fill"><code>fill</code></a></td>
<td><code>fill={true}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#loader"><code>loader</code></a></td>
<td><code>loader={imageLoader}</code></td>
<td>Function</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#sizes"><code>sizes</code></a></td>
<td><code>sizes="(max-width: 768px) 100vw, 33vw"</code></td>
<td>String</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#quality"><code>quality</code></a></td>
<td><code>quality={80}</code></td>
<td>Integer (1-100)</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#preload"><code>preload</code></a></td>
<td><code>preload={true}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#placeholder"><code>placeholder</code></a></td>
<td><code>placeholder="blur"</code></td>
<td>String</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#style"><code>style</code></a></td>
<td><code>style={{objectFit: "contain"}}</code></td>
<td>Object</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#onloadingcomplete"><code>onLoadingComplete</code></a></td>
<td><code>onLoadingComplete={img =&gt; done())}</code></td>
<td>Function</td>
<td>Deprecated</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#onload"><code>onLoad</code></a></td>
<td><code>onLoad={event =&gt; done())}</code></td>
<td>Function</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#onerror"><code>onError</code></a></td>
<td><code>onError(event =&gt; fail()}</code></td>
<td>Function</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#loading"><code>loading</code></a></td>
<td><code>loading="lazy"</code></td>
<td>String</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#blurdataurl"><code>blurDataURL</code></a></td>
<td><code>blurDataURL="data:image/jpeg..."</code></td>
<td>String</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#unoptimized"><code>unoptimized</code></a></td>
<td><code>unoptimized={true}</code></td>
<td>Boolean</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#overridesrc"><code>overrideSrc</code></a></td>
<td><code>overrideSrc="/seo.png"</code></td>
<td>String</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/image#decoding"><code>decoding</code></a></td>
<td><code>decoding="async"</code></td>
<td>String</td>
<td>-</td>
</tr>
</tbody></table>
<h4 id="src"><code>src</code></h4>
<p>The source of the image. Can be one of the following:</p>
<p>An internal path string.</p>
<pre data-lang="jsx"><code>&lt;Image src="/profile.png" /&gt;</code></pre>
<p>An absolute external URL (must be configured with <a href="#/docs/app/api-reference/components/image#remotepatterns">remotePatterns</a>).</p>
<pre data-lang="jsx"><code>&lt;Image src="https://example.com/profile.png" /&gt;</code></pre>
<p>A static import.</p>
<pre data-lang="jsx"><code>import profile from './profile.png'

export default function Page() {
  return &lt;Image src={profile} /&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>For security reasons, the Image Optimization API using the default <a href="#/docs/app/api-reference/components/image#loader">loader</a> will <em>not</em> forward headers when fetching the <code>src</code> image.
If the <code>src</code> image requires authentication, consider using the <a href="#/docs/app/api-reference/components/image#unoptimized">unoptimized</a> property to disable Image Optimization.</p>
</blockquote>
<h4 id="alt"><code>alt</code></h4>
<p>The <code>alt</code> property is used to describe the image for screen readers and search engines. It is also the fallback text if images have been disabled or an error occurs while loading the image.</p>
<p>It should contain text that could replace the image <a href="https://html.spec.whatwg.org/multipage/images.html#general-guidelines">without changing the meaning of the page</a>. It is not meant to supplement the image and should not repeat information that is already provided in the captions above or below the image.</p>
<p>If the image is <a href="https://html.spec.whatwg.org/multipage/images.html#a-purely-decorative-image-that-doesn't-add-any-information">purely decorative</a> or <a href="https://html.spec.whatwg.org/multipage/images.html#an-image-not-intended-for-the-user">not intended for the user</a>, the <code>alt</code> property should be an empty string (<code>alt=""</code>).</p>
<blockquote>
<p>Learn more about <a href="https://html.spec.whatwg.org/multipage/images.html#alt">image accessibility guidelines</a>.</p>
</blockquote>
<h4 id="width-and-height"><code>width</code> and <code>height</code></h4>
<p>The <code>width</code> and <code>height</code> properties represent the <a href="https://developer.mozilla.org/en-US/docs/Glossary/Intrinsic_Size">intrinsic</a> image size in pixels. This property is used to infer the correct <strong>aspect ratio</strong> used by browsers to reserve space for the image and avoid layout shift during loading. It does not determine the <em>rendered size</em> of the image, which is controlled by CSS.</p>
<pre data-lang="jsx"><code>&lt;Image src="/profile.png" width={500} height={500} /&gt;</code></pre>
<p>You <strong>must</strong> set both <code>width</code> and <code>height</code> properties unless:</p>
<ul>
<li>The image is statically imported.</li>
<li>The image has the <a href="#/docs/app/api-reference/components/image#fill"><code>fill</code> property</a></li>
</ul>
<p>If the height and width are unknown, we recommend using the <a href="#/docs/app/api-reference/components/image#fill"><code>fill</code> property</a>.</p>
<h4 id="fill"><code>fill</code></h4>
<p>A boolean that causes the image to expand to the size of the parent element.</p>
<pre data-lang="js"><code>&lt;Image src="/profile.png" fill={true} /&gt;</code></pre>
<p><strong>Positioning</strong>:</p>
<ul>
<li>The parent element <strong>must</strong> assign <code>position: "relative"</code>, <code>"fixed"</code>, <code>"absolute"</code>.</li>
<li>By default, the <code>&lt;img&gt;</code> element uses <code>position: "absolute"</code>.</li>
</ul>
<p><strong>Object Fit</strong>:</p>
<p>If no styles are applied to the image, the image will stretch to fit the container. You can use <code>objectFit</code> to control cropping and scaling.</p>
<ul>
<li><code>"contain"</code>: The image will be scaled down to fit the container and preserve aspect ratio.</li>
<li><code>"cover"</code>: The image will fill the container and be cropped.</li>
</ul>
<blockquote>
<p>Learn more about <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/position"><code>position</code></a> and <a href="https://developer.mozilla.org/docs/Web/CSS/object-fit"><code>object-fit</code></a>.</p>
</blockquote>
<h4 id="loader"><code>loader</code></h4>
<p>A custom function used to generate the image URL. The function receives the following parameters, and returns a URL string for the image:</p>
<ul>
<li><a href="#/docs/app/api-reference/components/image#src"><code>src</code></a></li>
<li><a href="#/docs/app/api-reference/components/image#width-and-height"><code>width</code></a></li>
<li><a href="#/docs/app/api-reference/components/image#quality"><code>quality</code></a></li>
</ul>
<pre data-lang="js"><code>'use client'

import Image from 'next/image'

const imageLoader = ({ src, width, quality }) =&gt; {
  return \`https://example.com/\${src}?w=\${width}&amp;q=\${quality || 75}\`
}

export default function Page() {
  return (
    &lt;Image
      loader={imageLoader}
      src="me.png"
      alt="Picture of the author"
      width={500}
      height={500}
    /&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Using props like <code>onLoad</code>, which accept a function, requires using <a href="https://react.dev/reference/rsc/use-client">Client Components</a> to serialize the provided function.</p>
</blockquote>
<p>Alternatively, you can use the <a href="#/docs/app/api-reference/components/image#loaderfile">loaderFile</a> configuration in <code>next.config.js</code> to configure every instance of <code>next/image</code> in your application, without passing a prop.</p>
<p>Most <code>images</code> options in <code>next.config.js</code> configure the built-in Image Optimization API, and do not apply to images served by a custom loader. This includes the security-related options <a href="#/docs/app/api-reference/components/image#remotepatterns"><code>images.remotePatterns</code></a>, <a href="#/docs/app/api-reference/components/image#localpatterns"><code>images.localPatterns</code></a>, <a href="#/docs/app/api-reference/components/image#dangerouslyallowlocalip"><code>images.dangerouslyAllowLocalIP</code></a>, <a href="#/docs/app/api-reference/components/image#dangerouslyallowsvg"><code>images.dangerouslyAllowSVG</code></a>, <a href="#/docs/app/api-reference/components/image#contentdispositiontype"><code>images.contentDispositionType</code></a>, and <a href="#/docs/app/api-reference/components/image#contentsecuritypolicy"><code>images.contentSecurityPolicy</code></a>. It is up to the loader to implement similar protections.</p>
<h4 id="sizes"><code>sizes</code></h4>
<p>Define the sizes of the image at different breakpoints. Used by the browser to choose the most appropriate size from the generated <code>srcset</code>.</p>
<pre data-lang="jsx"><code>import Image from 'next/image'

export default function Page() {
  return (
    &lt;div className="grid-element"&gt;
      &lt;Image
        fill
        src="/example.png"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><code>sizes</code> should be used when:</p>
<ul>
<li>The image is using the <a href="#/docs/app/api-reference/components/image#fill"><code>fill</code></a> prop</li>
<li>CSS is used to make the image responsive</li>
</ul>
<p>If <code>sizes</code> is missing, the browser assumes the image will be as wide as the viewport (<code>100vw</code>). This can cause unnecessarily large images to be downloaded.</p>
<p>In addition, <code>sizes</code> affects how <code>srcset</code> is generated:</p>
<ul>
<li>Without <code>sizes</code>, on an image with a <code>width</code>: Next.js generates a limited <code>srcset</code> (e.g. 1x, 2x), suitable for fixed-size images.</li>
<li>Without <code>sizes</code>, on a <code>fill</code> image: Next.js generates a <code>srcset</code> from <a href="#/docs/app/api-reference/components/image#devicesizes"><code>deviceSizes</code></a> only, as if the image spans the full viewport.</li>
<li>With <code>sizes</code>: Next.js generates a full <code>srcset</code> (e.g. 640w, 750w, etc.), optimized for responsive layouts.</li>
</ul>
<blockquote>
<p>Learn more about <code>srcset</code> and <code>sizes</code> on <a href="https://web.dev/learn/design/responsive-images/#sizes">web.dev</a> and <a href="https://developer.mozilla.org/docs/Web/HTML/Element/img#sizes">mdn</a>.</p>
</blockquote>
<h4 id="quality"><code>quality</code></h4>
<p>An integer between <code>1</code> and <code>100</code> that sets the quality of the optimized image. Higher values increase file size and visual fidelity. Lower values reduce file size but may affect sharpness.</p>
<pre data-lang="jsx"><code>// Default quality is 75
&lt;Image quality={75} /&gt;</code></pre>
<p>If you’ve configured <a href="#/docs/app/api-reference/components/image#qualities">qualities</a> in <code>next.config.js</code>, a value outside that list is coerced to the closest allowed entry. For example, with <code>qualities: [50, 75, 100]</code>, a <code>quality</code> of <code>80</code> is served as <code>75</code>. Development logs a warning so you can add the value to the allowlist.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If the original image is already low quality, setting a high quality value will increase the file size without improving appearance.</p>
</blockquote>
<h4 id="style"><code>style</code></h4>
<p>Allows passing CSS styles to the underlying image element.</p>
<pre data-lang="jsx"><code>const imageStyle = {
  borderRadius: '50%',
  border: '1px solid #fff',
  width: '100px',
  height: 'auto',
}

export default function ProfileImage() {
  return &lt;Image src="..." style={imageStyle} /&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you’re using the <code>style</code> prop to set a custom width, be sure to also set <code>height: 'auto'</code> to preserve the image’s aspect ratio.</p>
</blockquote>
<h4 id="preload"><code>preload</code></h4>
<p>A boolean that indicates if the image should be preloaded.</p>
<pre data-lang="jsx"><code>// Default preload is false
&lt;Image preload={false} /&gt;</code></pre>
<ul>
<li><code>true</code>: <a href="https://web.dev/preload-responsive-images/">Preloads</a> the image by inserting a <code>&lt;link&gt;</code> in the <code>&lt;head&gt;</code>.</li>
<li><code>false</code>: Does not preload the image.</li>
</ul>
<p><strong>When to use it:</strong></p>
<p>Use <code>preload</code> for a known <a href="https://nextjs.org/learn/seo/web-performance/lcp">Largest Contentful Paint (LCP)</a> image, such as a hero image, when you want the browser to start loading it before discovering its <code>&lt;img&gt;</code> element in the <code>&lt;body&gt;</code>.</p>
<p><strong>When not to use it:</strong></p>
<ul>
<li>When you have multiple images that could be considered the <a href="https://nextjs.org/learn/seo/web-performance/lcp">Largest Contentful Paint (LCP)</a> element depending on the viewport.</li>
<li>When the <code>loading</code> property is used.</li>
</ul>
<p><code>preload</code> does not set a fetch priority. On its own, the image and its preload hint use the browser's default priority. If you also set <a href="https://developer.mozilla.org/docs/Web/API/HTMLImageElement/fetchPriority"><code>fetchPriority</code></a>, Next.js forwards the value to both the <code>&lt;img&gt;</code> element and the preload hint, so you can combine <code>preload</code> with <code>fetchPriority="high"</code> when the image also needs to be prioritized over other requests.</p>
<p>In most cases, use <a href="#/docs/app/api-reference/components/image#loading"><code>loading="eager"</code></a> for an above-the-fold image to disable lazy loading. Add <a href="https://developer.mozilla.org/docs/Web/API/HTMLImageElement/fetchPriority"><code>fetchPriority="high"</code></a> to ask the browser to prioritize that request over other images. <code>fetchPriority</code> alone does not disable lazy loading.</p>
<p>React may also automatically preload eagerly loaded images during server rendering. Learn more about <a href="https://react.dev/reference/react-dom/components/img#controlling-image-preloading-during-server-rendering">React's image preloading behavior</a>.</p>
<h4 id="priority"><code>priority</code></h4>
<p>Starting with Next.js 16, the <code>priority</code> property is deprecated. Use <a href="#/docs/app/api-reference/components/image#preload"><code>preload</code></a> to preserve the same preloading behavior, or <a href="#/docs/app/api-reference/components/image#loading"><code>loading="eager"</code></a> if you only need to disable lazy loading.</p>
<h4 id="loading"><code>loading</code></h4>
<p>Controls when the image should start loading.</p>
<pre data-lang="jsx"><code>// Defaults to lazy
&lt;Image loading="lazy" /&gt;</code></pre>
<ul>
<li><code>lazy</code>: Defer loading the image until it reaches a calculated distance from the viewport.</li>
<li><code>eager</code>: Load the image immediately, regardless of its position in the page.</li>
</ul>
<p>Use <code>eager</code> only when you want to ensure the image is loaded immediately.</p>
<blockquote>
<p>Learn more about the <a href="https://developer.mozilla.org/docs/Web/HTML/Element/img#loading"><code>loading</code> attribute</a>.</p>
</blockquote>
<h4 id="placeholder"><code>placeholder</code></h4>
<p>Specifies a placeholder to use while the image is loading, improving the perceived loading performance.</p>
<pre data-lang="jsx"><code>// defaults to empty
&lt;Image placeholder="empty" /&gt;</code></pre>
<ul>
<li><code>empty</code>: No placeholder while the image is loading.</li>
<li><code>blur</code>: Use a blurred version of the image as a placeholder. Must be used with the <a href="#/docs/app/api-reference/components/image#blurdataurl"><code>blurDataURL</code></a> property.</li>
<li><code>data:image/...</code>: Uses the <a href="https://developer.mozilla.org/docs/Web/HTTP/Basics_of_HTTP/Data_URIs">Data URL</a> as the placeholder.</li>
</ul>
<p><strong>Examples:</strong></p>
<ul>
<li><a href="https://image-component.nextjs.gallery/placeholder"><code>blur</code> placeholder</a></li>
<li><a href="https://image-component.nextjs.gallery/shimmer">Shimmer effect with data URL <code>placeholder</code> prop</a></li>
<li><a href="https://image-component.nextjs.gallery/color">Color effect with <code>blurDataURL</code> prop</a></li>
</ul>
<blockquote>
<p>Learn more about the <a href="https://developer.mozilla.org/docs/Web/HTML/Element/img#placeholder"><code>placeholder</code> attribute</a>.</p>
</blockquote>
<h4 id="blurdataurl"><code>blurDataURL</code></h4>
<p>A <a href="https://developer.mozilla.org/docs/Web/HTTP/Basics_of_HTTP/Data_URIs">Data URL</a> to
be used as a placeholder image before the image successfully loads. Can be automatically set or used with the <a href="#/docs/app/api-reference/components/image#placeholder"><code>placeholder="blur"</code></a> property.</p>
<pre data-lang="jsx"><code>&lt;Image placeholder="blur" blurDataURL="..." /&gt;</code></pre>
<p>The image is automatically enlarged and blurred, so a very small image (10px or less) is recommended.</p>
<p><strong>Automatic</strong></p>
<p>If <code>src</code> is a static import of a <code>jpg</code>, <code>png</code>, <code>webp</code>, or <code>avif</code> file, <code>blurDataURL</code> is added automatically—unless the image is animated.</p>
<p><strong>Manually set</strong></p>
<p>If the image is dynamic or remote, you must provide <code>blurDataURL</code> yourself. To generate one, you can use:</p>
<ul>
<li><a href="https://png-pixel.com">A online tool like png-pixel.com</a></li>
<li><a href="https://github.com/joe-bell/plaiceholder">A library like Plaiceholder</a></li>
</ul>
<p>A large blurDataURL may hurt performance. Keep it small and simple.</p>
<p><strong>Examples:</strong></p>
<ul>
<li><a href="https://image-component.nextjs.gallery/placeholder">Default <code>blurDataURL</code> prop</a></li>
<li><a href="https://image-component.nextjs.gallery/color">Color effect with <code>blurDataURL</code> prop</a></li>
</ul>
<h4 id="onload"><code>onLoad</code></h4>
<p>A callback function that is invoked once the image is completely loaded and the <a href="#/docs/app/api-reference/components/image#placeholder">placeholder</a> has been removed.</p>
<pre data-lang="jsx"><code>&lt;Image onLoad={(e) =&gt; console.log(e.target.naturalWidth)} /&gt;</code></pre>
<p>The callback function will be called with one argument, the event which has a <code>target</code> that references the underlying <code>&lt;img&gt;</code> element.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Using props like <code>onLoad</code>, which accept a function, requires using <a href="https://react.dev/reference/rsc/use-client">Client Components</a> to serialize the provided function.</p>
</blockquote>
<h4 id="onerror"><code>onError</code></h4>
<p>A callback function that is invoked if the image fails to load.</p>
<pre data-lang="jsx"><code>&lt;Image onError={(e) =&gt; console.error(e.target.id)} /&gt;</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Using props like <code>onError</code>, which accept a function, requires using <a href="https://react.dev/reference/rsc/use-client">Client Components</a> to serialize the provided function.</p>
</blockquote>
<h4 id="unoptimized"><code>unoptimized</code></h4>
<p>A boolean that indicates if the image should skip the Image Optimization API to be served as-is. This is useful for images that do not benefit from optimization such as small images (less than 1KB), vector images (SVG), or animated images (GIF).</p>
<pre data-lang="js"><code>import Image from 'next/image'

const UnoptimizedImage = (props) =&gt; {
  // Default is false
  return &lt;Image {...props} unoptimized /&gt;
}</code></pre>
<ul>
<li><code>true</code>: The source image will be served as-is from the <code>src</code> instead of changing quality, size, or format.</li>
<li><code>false</code>: The source image will be optimized.</li>
</ul>
<p>Since Next.js 12.3.0, this prop can be assigned to all images by updating <code>next.config.js</code> with the following configuration:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    unoptimized: true,
  },
}</code></pre>
<p>Most <code>images</code> options in <code>next.config.js</code> configure the built-in Image Optimization API and do not apply to unoptimized images. This includes <a href="#/docs/app/api-reference/components/image#contentdispositiontype"><code>contentDispositionType</code></a> and <a href="#/docs/app/api-reference/components/image#contentsecuritypolicy"><code>contentSecurityPolicy</code></a>.</p>
<h4 id="overridesrc"><code>overrideSrc</code></h4>
<p>When providing the <code>src</code> prop to the <code>&lt;Image&gt;</code> component, both the <code>srcset</code> and <code>src</code> attributes are generated automatically for the resulting <code>&lt;img&gt;</code>.</p>
<pre data-lang='jsx title="input.js"'><code>&lt;Image src="/profile.jpg" /&gt;</code></pre>
<pre data-lang='html title="output.html"'><code>&lt;img
  srcset="
    /_next/image?url=%2Fprofile.jpg&amp;w=640&amp;q=75 1x,
    /_next/image?url=%2Fprofile.jpg&amp;w=828&amp;q=75 2x
  "
  src="/_next/image?url=%2Fprofile.jpg&amp;w=828&amp;q=75"
/&gt;</code></pre>
<p>In some cases, it is not desirable to have the <code>src</code> attribute generated and you may wish to override it using the <code>overrideSrc</code> prop.</p>
<p>For example, when upgrading an existing website from <code>&lt;img&gt;</code> to <code>&lt;Image&gt;</code>, you may wish to maintain the same <code>src</code> attribute for SEO purposes such as image ranking or avoiding recrawl.</p>
<pre data-lang='jsx title="input.js"'><code>&lt;Image src="/profile.jpg" overrideSrc="/override.jpg" /&gt;</code></pre>
<pre data-lang='html title="output.html"'><code>&lt;img
  srcset="
    /_next/image?url=%2Fprofile.jpg&amp;w=640&amp;q=75 1x,
    /_next/image?url=%2Fprofile.jpg&amp;w=828&amp;q=75 2x
  "
  src="/override.jpg"
/&gt;</code></pre>
<h4 id="decoding"><code>decoding</code></h4>
<p>A hint to the browser indicating if it should wait for the image to be decoded before presenting other content updates or not.</p>
<pre data-lang="jsx"><code>// Default is async
&lt;Image decoding="async" /&gt;</code></pre>
<ul>
<li><code>async</code>: Asynchronously decode the image and allow other content to be rendered before it completes.</li>
<li><code>sync</code>: Synchronously decode the image for atomic presentation with other content.</li>
<li><code>auto</code>: No preference. The browser chooses the best approach.</li>
</ul>
<blockquote>
<p>Learn more about the <a href="https://developer.mozilla.org/docs/Web/HTML/Element/img#decoding"><code>decoding</code> attribute</a>.</p>
</blockquote>
<h3 id="other-props">Other Props</h3>
<p>Other properties on the <code>&lt;Image /&gt;</code> component will be passed to the underlying <code>img</code> element with the exception of the following:</p>
<ul>
<li><code>srcSet</code>: Use <a href="#/docs/app/api-reference/components/image#devicesizes">Device Sizes</a> instead.</li>
</ul>
<h3 id="deprecated-props">Deprecated props</h3>
<h4 id="onloadingcomplete"><code>onLoadingComplete</code></h4>
<blockquote>
<p><strong>Warning:</strong></p>
<p>Deprecated in Next.js 14, use <a href="#/docs/app/api-reference/components/image#onload"><code>onLoad</code></a> instead.</p>
</blockquote>
<p>A callback function that is invoked once the image is completely loaded and the <a href="#/docs/app/api-reference/components/image#placeholder">placeholder</a> has been removed.</p>
<p>The callback function will be called with one argument, a reference to the underlying <code>&lt;img&gt;</code> element.</p>
<pre data-lang="jsx"><code>'use client'

&lt;Image onLoadingComplete={(img) =&gt; console.log(img.naturalWidth)} /&gt;</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Using props like <code>onLoadingComplete</code>, which accept a function, requires using <a href="https://react.dev/reference/rsc/use-client">Client Components</a> to serialize the provided function.</p>
</blockquote>
<h3 id="configuration-options">Configuration options</h3>
<p>You can configure the Image Component in <code>next.config.js</code>. The following options are available:</p>
<h4 id="localpatterns"><code>localPatterns</code></h4>
<p>Use <code>localPatterns</code> in your <code>next.config.js</code> file to allow images from specific local paths to be optimized and block all others.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    localPatterns: [
      {
        pathname: '/assets/images/**',
        search: '',
      },
    ],
  },
}</code></pre>
<p>The example above will ensure the <code>src</code> property of <code>next/image</code> must start with <code>/assets/images/</code> and must not have a query string. Attempting to optimize any other path will respond with <code>400</code> Bad Request error.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Omitting the <code>search</code> property allows all search parameters which could allow malicious actors to optimize URLs you did not intend. Try using a specific value like <code>search: '?v=2'</code> to ensure an exact match.</p>
</blockquote>
<h4 id="remotepatterns"><code>remotePatterns</code></h4>
<p>Use <code>remotePatterns</code> in your <code>next.config.js</code> file to allow images from specific external paths and block all others. This ensures that only external images from your account can be served.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    remotePatterns: [new URL('https://example.com/account123/**')],
  },
}</code></pre>
<p>You can also configure <code>remotePatterns</code> using the object:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'example.com',
        port: '',
        pathname: '/account123/**',
        search: '',
      },
    ],
  },
}</code></pre>
<p>The example above will ensure the <code>src</code> property of <code>next/image</code> must start with <code>https://example.com/account123/</code> and must not have a query string. Any other protocol, hostname, port, or unmatched path will respond with <code>400</code> Bad Request.</p>
<p><strong>Wildcard Patterns:</strong></p>
<p>Wildcard patterns can be used for both <code>pathname</code> and <code>hostname</code> and have the following syntax:</p>
<ul>
<li><code>*</code> match a single path segment or subdomain</li>
<li><code>**</code> match any number of path segments at the end or subdomains at the beginning. This syntax does not work in the middle of the pattern.</li>
</ul>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.example.com',
        port: '',
        search: '',
      },
    ],
  },
}</code></pre>
<p>This allows subdomains like <code>image.example.com</code>. Query strings and custom ports are still blocked.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When omitting <code>protocol</code>, <code>port</code>, <code>pathname</code>, or <code>search</code> then the wildcard <code>**</code> is implied. This is not recommended because it may allow malicious actors to optimize urls you did not intend.</p>
</blockquote>
<p><strong>Query Strings</strong>:</p>
<p>You can also restrict query strings using the <code>search</code> property:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.example.com',
        search: '?v=1727111025337',
      },
    ],
  },
}</code></pre>
<p>The example above will ensure the <code>src</code> property of <code>next/image</code> must start with <code>https://assets.example.com</code> and must have the exact query string <code>?v=1727111025337</code>. Any other protocol or query string will respond with <code>400</code> Bad Request.</p>
<p>Note that any allowed <code>remotePatterns</code> that respond with a redirect will follow the redirect from the remote image server without validating <code>remotePatterns</code> again on the redirect location. You can reduce or disable redirects by configuring <a href="#/docs/app/api-reference/components/image#maximumredirects">maximumRedirects</a>.</p>
<h4 id="loaderfile"><code>loaderFile</code></h4>
<p><code>loaderFile</code> allows you to use a custom image optimization service instead of Next.js.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    loader: 'custom',
    loaderFile: './my/image/loader.js',
  },
}</code></pre>
<p>The path must be relative to the project root. The file must export a default function that returns a URL string:</p>
<pre data-lang='js title="my/image/loader.js"'><code>'use client'

export default function myImageLoader({ src, width, quality }) {
  return \`https://example.com/\${src}?w=\${width}&amp;q=\${quality || 75}\`
}</code></pre>
<p><strong>Example:</strong></p>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/images#example-loader-configuration">Custom Image Loader Configuration</a></li>
</ul>
<blockquote>
<p>Alternatively, you can use the <a href="#/docs/app/api-reference/components/image#loader"><code>loader</code> prop</a> to configure each instance of <code>next/image</code>.</p>
</blockquote>
<h4 id="path"><code>path</code></h4>
<p><code>path</code> sets the URL that <code>next/image</code> uses for optimized images. The default value for <code>path</code> is <code>/_next/image</code>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    path: '/my-prefix/_next/image',
  },
}</code></pre>
<p>With the example above, <code>next/image</code> renders <code>src</code> values such as <code>/my-prefix/_next/image?url=...&amp;w=...&amp;q=...</code>.</p>
<p><code>path</code> does not change where Next.js serves the Image Optimization API. The server always serves it at <code>/_next/image</code>, prefixed with <a href="#/docs/app/api-reference/config/next-config-js/basePath"><code>basePath</code></a> if you set one. Next.js doesn't add <code>basePath</code> to a custom <code>path</code>. When you change <code>path</code>, something in front of Next.js, such as a reverse proxy or CDN, has to route requests for that path to <code>/_next/image</code> with the same query string, or to <code>&lt;basePath&gt;/_next/image</code> if you set <code>basePath</code>. Otherwise those requests return <code>404</code>.</p>
<h4 id="devicesizes"><code>deviceSizes</code></h4>
<p><code>deviceSizes</code> allows you to specify a list of device width breakpoints. These widths are used when the <code>next/image</code> component uses the <a href="#/docs/app/api-reference/components/image#sizes"><code>sizes</code></a> prop, or the <a href="#/docs/app/api-reference/components/image#fill"><code>fill</code></a> prop without <code>sizes</code>, to ensure the correct image is served for the user's device.</p>
<p>If no configuration is provided, the default below is used:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
}</code></pre>
<h4 id="imagesizes"><code>imageSizes</code></h4>
<p><code>imageSizes</code> allows you to specify a list of image widths. These widths are concatenated with the array of <a href="#/docs/app/api-reference/components/image#devicesizes">device sizes</a> to form the full array of sizes used to generate image <a href="https://developer.mozilla.org/docs/Web/API/HTMLImageElement/srcset">srcset</a>.</p>
<p>If no configuration is provided, the default below is used:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
  },
}</code></pre>
<p><code>imageSizes</code> is only used for images which provide a <a href="#/docs/app/api-reference/components/image#sizes"><code>sizes</code></a> prop, which indicates that the image is less than the full width of the screen. Therefore, the sizes in <code>imageSizes</code> should all be smaller than the smallest size in <code>deviceSizes</code>.</p>
<h4 id="qualities"><code>qualities</code></h4>
<p><code>qualities</code> allows you to specify a list of image quality values.</p>
<p>If not configuration is provided, the default below is used:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    qualities: [75],
  },
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This field is required starting with Next.js 16 because unrestricted access could allow malicious actors to optimize more qualities than you intended.</p>
</blockquote>
<p>You can add more image qualities to the allowlist, such as the following:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    qualities: [25, 50, 75, 100],
  },
}</code></pre>
<p>In the example above, only four qualities are allowed: 25, 50, 75, and 100.</p>
<p>If the <a href="#/docs/app/api-reference/components/image#quality"><code>quality</code></a> prop does not match a value in this array, the closest allowed value will be used.</p>
<p>If the REST API is visited directly with a quality that does not match a value in this array, the server will return a 400 Bad Request response.</p>
<h4 id="formats"><code>formats</code></h4>
<p><code>formats</code> allows you to specify a list of image formats to be used.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    // Default
    formats: ['image/webp'],
  },
}</code></pre>
<p>Next.js automatically detects the browser's supported image formats via the request's <code>Accept</code> header in order to determine the best output format.</p>
<p>If the <code>Accept</code> header matches more than one of the configured formats, the first match in the array is used. Therefore, the array order matters. If there is no match (or the source image is animated), it will use the original image's format.</p>
<p>You can enable AVIF support, which will fallback to the original format of the src image if the browser <a href="https://caniuse.com/avif">does not support AVIF</a>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    formats: ['image/avif'],
  },
}</code></pre>
<p>You can also enable both AVIF and WebP formats together. AVIF will be preferred for browsers that support it, with WebP as a fallback:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>We still recommend using WebP for most use cases.</li>
<li>AVIF generally takes 50% longer to encode but it compresses 20% smaller compared to WebP. This means that the first time an image is requested, it will typically be slower, but subsequent requests that are cached will be faster.</li>
<li>When using multiple formats, Next.js will cache each format separately. This means increased storage requirements compared to using a single format, as both AVIF and WebP versions of images will be stored for different browser support.</li>
<li>If you self-host with a Proxy/CDN in front of Next.js, you must configure the Proxy to forward the <code>Accept</code> header.</li>
</ul>
</blockquote>
<h4 id="minimumcachettl"><code>minimumCacheTTL</code></h4>
<p><code>minimumCacheTTL</code> allows you to configure the Time to Live (TTL) in seconds for cached optimized images. In many cases, it's better to use a <a href="#/docs/app/getting-started/images#local-images">Static Image Import</a> which will automatically hash the file contents and cache the image with a long-lived <code>immutable</code> <code>Cache-Control</code> header.</p>
<p>If no configuration is provided, the default below is used.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    minimumCacheTTL: 14400, // 4 hours
  },
}</code></pre>
<p>You can increase the TTL to reduce the number of revalidations and potentially lower cost:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    minimumCacheTTL: 2678400, // 31 days
  },
}</code></pre>
<p>The expiration (or rather Max Age) of the optimized image is defined by either the <code>minimumCacheTTL</code> or the upstream image <code>Cache-Control</code> header, whichever is larger.</p>
<p>If you need to change the caching behavior per image, you can configure <a href="#/docs/app/api-reference/config/next-config-js/headers"><code>headers</code></a> to set the <code>Cache-Control</code> header on the upstream image (e.g. <code>/some-asset.jpg</code>, not <code>/_next/image</code> itself).</p>
<p>There is no mechanism to invalidate the cache at this time, so its best to keep <code>minimumCacheTTL</code> low. Otherwise you may need to manually change the <a href="#/docs/app/api-reference/components/image#src"><code>src</code></a> prop or delete the cached file <code>&lt;distDir&gt;/cache/images</code>.</p>
<h4 id="disablestaticimages"><code>disableStaticImages</code></h4>
<p><code>disableStaticImages</code> allows you to disable static image imports.</p>
<p>The default behavior allows you to import static files such as <code>import icon from './icon.png'</code> and then pass that to the <code>src</code> property. In some cases, you may wish to disable this feature if it conflicts with other plugins that expect the import to behave differently.</p>
<p>You can disable static image imports inside your <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    disableStaticImages: true,
  },
}</code></pre>
<h4 id="maximumredirects"><code>maximumRedirects</code></h4>
<p>The default image optimization loader will follow HTTP redirects when fetching local or remote images up to 3 times.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    maximumRedirects: 3,
  },
}</code></pre>
<p>For your convenience, these redirects do not need to satisfy <a href="#/docs/app/api-reference/components/image#remotepatterns">remotePatterns</a>.</p>
<p>You can configure the number of redirects to follow when fetching images. Setting the value to <code>0</code> will disable following redirects.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    maximumRedirects: 0,
  },
}</code></pre>
<h4 id="maximumdiskcachesize"><code>maximumDiskCacheSize</code></h4>
<p>The default image optimization loader will write optimized images to disk so subsequent requests can be served faster from the disk cache.</p>
<p>You can configure the maximum disk cache size in bytes, for example 500 MB:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    maximumDiskCacheSize: 500_000_000,
  },
}</code></pre>
<p>You can also disable the disk cache entirely by setting the value to <code>0</code>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    maximumDiskCacheSize: 0,
  },
}</code></pre>
<p>If no value is configured, the default behavior is to check the current available disk space once during startup and use 50%.</p>
<p>When the disk cache exceeds the configured size, the least recently used optimized images will be deleted until the cache is under the limit again.</p>
<p>Alternatively, you can implement your own cache handler using <a href="#/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath"><code>cacheHandler</code></a> which will ignore the <code>maximumDiskCacheSize</code> configuration.</p>
<h4 id="maximumresponsebody"><code>maximumResponseBody</code></h4>
<p>The default image optimization loader will fetch source images up to 50 MB in size.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    maximumResponseBody: 50_000_000,
  },
}</code></pre>
<p>If you know all your source images are small, you can protect memory constrained servers by reducing this to a smaller value such as 5 MB.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    maximumResponseBody: 5_000_000,
  },
}</code></pre>
<h4 id="dangerouslyallowlocalip"><code>dangerouslyAllowLocalIP</code></h4>
<p>In rare cases when self-hosting Next.js on a private network, you may want to allow optimizing images from local IP addresses on the same network. This is not recommended for most users because it could allow malicious users to access content on your internal network.</p>
<p>By default, the value is false.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    dangerouslyAllowLocalIP: false,
  },
}</code></pre>
<p>If you need to optimize remote images hosted elsewhere in your local network, you can set the value to true.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    dangerouslyAllowLocalIP: true,
  },
}</code></pre>
<p>This might be necessary when hosting Next.js in a VPC with split-horizon DNS and you receive status 400 Bad Request. Only enable once you understand the SSRF risk.</p>
<h4 id="dangerouslyallowsvg"><code>dangerouslyAllowSVG</code></h4>
<p>Next.js never resizes or compresses SVG images. SVG is a vector format, meaning browsers can resize the image without losing quality. No server-side rasterization is needed.</p>
<p>SVG has many of the same features as HTML/CSS, including support for inline <code>&lt;script&gt;</code> tags. The Image Optimization API using the default <a href="#/docs/app/api-reference/components/image#loader"><code>loader</code></a> serves images through the same domain as your application. When an untrusted SVG is served with your application's origin, it can introduce vulnerabilities without proper <a href="#/docs/app/api-reference/components/image#contentdispositiontype"><code>contentDispositionType</code></a> and <a href="#/docs/app/api-reference/components/image#contentsecuritypolicy">Content Security Policy (CSP)</a> headers.</p>
<p>Instead of using <code>dangerouslyAllowSVG</code>, we recommend using the <a href="#/docs/app/api-reference/components/image#unoptimized"><code>unoptimized</code></a> prop when the <a href="#/docs/app/api-reference/components/image#src"><code>src</code></a> prop is an SVG. This happens automatically when <code>src</code> ends with <code>".svg"</code>.</p>
<pre data-lang="jsx"><code>&lt;Image src="/my-image.svg" unoptimized /&gt;</code></pre>
<p>This skips the Image Optimization API and serves the SVG directly from the source.</p>
<p>When using <a href="#/docs/app/api-reference/components/image#unoptimized"><code>unoptimized</code></a>, Next.js does not proxy remote untrusted images through your domain. This reduces <a href="https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS">XSS risks</a> because of <a href="https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy">same-origin policies</a>. You must not serve untrusted SVGs from your own domain.</p>
<p>If you can't use the <a href="#/docs/app/api-reference/components/image#unoptimized"><code>unoptimized</code></a> prop and you understand the risks, you can enable SVG pass-through in the Image Optimization API with <code>dangerouslyAllowSVG: true</code>. SVGs will be proxied through your domain without alteration.</p>
<p>When using <code>dangerouslyAllowSVG</code>, it is strongly recommended to keep the default <code>contentDispositionType: 'attachment'</code> to force the browser to download the image, as well as the default <a href="#/docs/app/api-reference/components/image#contentsecuritypolicy"><code>contentSecurityPolicy</code></a> to prevent scripts embedded in the image from executing.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    dangerouslyAllowSVG: true,
  },
}</code></pre>
<p>The default value of <code>dangerouslyAllowSVG</code> is <code>false</code>.</p>
<h4 id="contentdispositiontype"><code>contentDispositionType</code></h4>
<p><code>contentDispositionType</code> allows you to configure the <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Disposition"><code>Content-Disposition</code></a> header.</p>
<p>The default value is <code>attachment</code> which forces the browser to download the image when visiting directly. This is particularly important when <a href="#/docs/app/api-reference/components/image#dangerouslyallowsvg"><code>dangerouslyAllowSVG</code></a> is true, since the API can serve arbitrary remote images.</p>
<p>You can optionally configure <code>inline</code> to allow the browser to render the image when visiting directly, without downloading it.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    contentDispositionType: 'inline',
  },
}</code></pre>
<p>This option only applies to the Image Optimization API, and does not apply to <a href="#/docs/app/api-reference/components/image#unoptimized"><code>unoptimized</code></a> images or images using a custom <a href="#/docs/app/api-reference/components/image#loader"><code>loader</code></a>.</p>
<h4 id="contentsecuritypolicy"><code>contentSecurityPolicy</code></h4>
<p><code>contentSecurityPolicy</code> allows you to configure the <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP"><code>Content-Security-Policy</code></a> header for images.</p>
<p>The default value prevents SVG files served with <a href="#/docs/app/api-reference/components/image#dangerouslyallowsvg"><code>dangerouslyAllowSVG</code></a> from executing scripts or including iframes if visited directly without <a href="#/docs/app/api-reference/components/image#contentdispositiontype"><code>contentDispositionType: 'attachment'</code></a>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;", // default value
  },
}</code></pre>
<p>You can configure a stricter policy, for example one that also restricts other resources, such as images, styles, and fonts, to your application's origin:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    contentSecurityPolicy:
      "default-src 'self'; script-src 'none'; frame-src 'none'; sandbox;",
  },
}</code></pre>
<p>This option only applies to the Image Optimization API, and does not apply to <a href="#/docs/app/api-reference/components/image#unoptimized"><code>unoptimized</code></a> images or images using a custom <a href="#/docs/app/api-reference/components/image#loader"><code>loader</code></a>.</p>
<h3 id="deprecated-configuration-options">Deprecated configuration options</h3>
<h4 id="domains"><code>domains</code></h4>
<blockquote>
<p><strong>Warning:</strong></p>
<p>Deprecated since Next.js 14 in favor of strict <a href="#/docs/app/api-reference/components/image#remotepatterns"><code>remotePatterns</code></a> in order to protect your application from malicious users.</p>
</blockquote>
<p>Similar to <a href="#/docs/app/api-reference/components/image#remotepatterns"><code>remotePatterns</code></a>, the <code>domains</code> configuration can be used to provide a list of allowed hostnames for external images. However, the <code>domains</code> configuration does not support wildcard pattern matching and it cannot restrict protocol, port, or pathname.</p>
<p>Since most remote image servers are shared between multiple tenants, it's safer to use <code>remotePatterns</code> to ensure only the intended images are optimized.</p>
<p>Below is an example of the <code>domains</code> property in the <code>next.config.js</code> file:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    domains: ['assets.acme.com'],
  },
}</code></pre>
<h2 id="functions">Functions</h2>
<h3 id="getimageprops"><code>getImageProps</code></h3>
<p>The <code>getImageProps</code> function can be used to get the props that would be passed to the underlying <code>&lt;img&gt;</code> element, and instead pass them to another component, style, canvas, etc.</p>
<pre data-lang="jsx"><code>import { getImageProps } from 'next/image'

const { props } = getImageProps({
  src: 'https://example.com/image.jpg',
  alt: 'A scenic mountain view',
  width: 1200,
  height: 800,
})

function ImageWithCaption() {
  return (
    &lt;figure&gt;
      &lt;img {...props} /&gt;
      &lt;figcaption&gt;A scenic mountain view&lt;/figcaption&gt;
    &lt;/figure&gt;
  )
}</code></pre>
<p>This also avoid calling React <code>useState()</code> so it can lead to better performance, but it cannot be used with the <a href="#/docs/app/api-reference/components/image#placeholder"><code>placeholder</code></a> prop because the placeholder will never be removed.</p>
<h2 id="known-browser-bugs">Known browser bugs</h2>
<p>This <code>next/image</code> component uses browser native <a href="https://caniuse.com/loading-lazy-attr">lazy loading</a>, which may fallback to eager loading for older browsers before Safari 15.4. When using the blur-up placeholder, older browsers before Safari 12 will fallback to empty placeholder. When using styles with <code>width</code>/<code>height</code> of <code>auto</code>, it is possible to cause <a href="https://web.dev/cls/">Layout Shift</a> on older browsers before Safari 15 that don't <a href="https://caniuse.com/mdn-html_elements_img_aspect_ratio_computed_from_attributes">preserve the aspect ratio</a>. For more details, see <a href="https://www.youtube.com/watch?v=4-d_SoCHeWE">this MDN video</a>.</p>
<ul>
<li><a href="https://bugs.webkit.org/show_bug.cgi?id=243601">Safari 15 - 16.3</a> display a gray border while loading. Safari 16.4 <a href="https://webkit.org/blog/13966/webkit-features-in-safari-16-4/#:~:text=Now%20in%20Safari%2016.4%2C%20a%20gray%20line%20no%20longer%20appears%20to%20mark%20the%20space%20where%20a%20lazy%2Dloaded%20image%20will%20appear%20once%20it%E2%80%99s%20been%20loaded.">fixed this issue</a>. Possible solutions:<ul>
<li>Use CSS <code>@supports (font: -apple-system-body) and (-webkit-appearance: none) { img[loading="lazy"] { clip-path: inset(0.6px) } }</code></li>
<li>Use <a href="#/docs/app/api-reference/components/image#loading"><code>loading="eager"</code></a> if the image is above the fold</li>
</ul>
</li>
<li><a href="https://bugzilla.mozilla.org/show_bug.cgi?id=1556156">Firefox 67+</a> displays a white background while loading. Possible solutions:<ul>
<li>Enable <a href="#/docs/app/api-reference/components/image#formats">AVIF <code>formats</code></a></li>
<li>Use <a href="#/docs/app/api-reference/components/image#placeholder"><code>placeholder</code></a></li>
</ul>
</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="styling-images">Styling images</h3>
<p>Styling the Image component is similar to styling a normal <code>&lt;img&gt;</code> element, but there are a few guidelines to keep in mind:</p>
<p>Use <code>className</code> or <code>style</code>, not <code>styled-jsx</code>. In most cases, we recommend using the <code>className</code> prop. This can be an imported <a href="#/docs/app/getting-started/css">CSS Module</a>, a <a href="#/docs/app/getting-started/css#global-css">global stylesheet</a>, etc.</p>
<pre data-lang="jsx"><code>import styles from './styles.module.css'

export default function MyImage() {
  return &lt;Image className={styles.image} src="/my-image.png" alt="My Image" /&gt;
}</code></pre>
<p>You can also use the <code>style</code> prop to assign inline styles.</p>
<pre data-lang="jsx"><code>export default function MyImage() {
  return (
    &lt;Image style={{ borderRadius: '8px' }} src="/my-image.png" alt="My Image" /&gt;
  )
}</code></pre>
<p>When using <code>fill</code>, the parent element must be positioned, with <code>position: relative</code>, <code>fixed</code>, or <code>absolute</code>. The image itself uses <code>position: absolute</code>, so it sizes against the nearest positioned ancestor.</p>
<pre data-lang="jsx"><code>&lt;div style={{ position: 'relative' }}&gt;
  &lt;Image fill src="/my-image.png" alt="My Image" /&gt;
&lt;/div&gt;</code></pre>
<p>You cannot use <a href="#/docs/app/guides/css-in-js">styled-jsx</a> because it's scoped to the current component (unless you mark the style as <code>global</code>).</p>
<h3 id="responsive-images-with-a-static-export">Responsive images with a static export</h3>
<p>When you import a static image, Next.js automatically sets its width and height based on the file. You can make the image responsive by setting the style:</p>
<p><img alt="Responsive image filling the width and height of its parent container" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/responsive-image.png"/></p>
<pre data-lang="jsx"><code>import Image from 'next/image'
import mountains from '../public/mountains.jpg'

export default function Responsive() {
  return (
    &lt;div style={{ display: 'flex', flexDirection: 'column' }}&gt;
      &lt;Image
        alt="Mountains"
        // Importing an image will
        // automatically set the width and height
        src={mountains}
        sizes="100vw"
        // Make the image display full width
        // and preserve its aspect ratio
        style={{
          width: '100%',
          height: 'auto',
        }}
      /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h3 id="responsive-images-with-a-remote-url">Responsive images with a remote URL</h3>
<p>If the source image is a dynamic or a remote URL, you must provide the width and height props so Next.js can calculate the aspect ratio:</p>
<pre data-lang='jsx title="components/page.js"'><code>import Image from 'next/image'

export default function Page({ photoUrl }) {
  return (
    &lt;Image
      src={photoUrl}
      alt="Picture of the author"
      sizes="100vw"
      style={{
        width: '100%',
        height: 'auto',
      }}
      width={500}
      height={300}
    /&gt;
  )
}</code></pre>
<p>Try it out:</p>
<ul>
<li><a href="https://image-component.nextjs.gallery/responsive">Demo the image responsive to viewport</a></li>
</ul>
<h3 id="responsive-image-with-fill">Responsive image with <code>fill</code></h3>
<p>If you don't know the aspect ratio of the image, you can add the <a href="#/docs/app/api-reference/components/image#fill"><code>fill</code> prop</a> with the <code>objectFit</code> prop set to <code>cover</code>. This will make the image fill the full width of its parent container.</p>
<p><img alt="Grid of images filling parent container width" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/fill-container.png"/></p>
<pre data-lang="jsx"><code>import Image from 'next/image'
import mountains from '../public/mountains.jpg'

export default function Fill() {
  return (
    &lt;div
      style={{
        display: 'grid',
        gridGap: '8px',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, auto))',
      }}
    &gt;
      &lt;div style={{ position: 'relative', width: '400px' }}&gt;
        &lt;Image
          alt="Mountains"
          src={mountains}
          fill
          sizes="(min-width: 808px) 50vw, 100vw"
          style={{
            objectFit: 'cover', // cover, contain, none
          }}
        /&gt;
      &lt;/div&gt;
      {/* And more images in the grid... */}
    &lt;/div&gt;
  )
}</code></pre>
<h3 id="background-image">Background Image</h3>
<p>Use the <code>fill</code> prop to make the image cover the entire screen area:</p>
<p><img alt="Background image taking full width and height of page" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/background-image.png"/></p>
<pre data-lang="jsx"><code>import Image from 'next/image'
import mountains from '../public/mountains.jpg'

export default function Background() {
  return (
    &lt;Image
      alt="Mountains"
      src={mountains}
      placeholder="blur"
      quality={100}
      fill
      sizes="100vw"
      style={{
        objectFit: 'cover',
      }}
    /&gt;
  )
}</code></pre>
<p>For examples of the Image component used with the various styles, see the <a href="https://image-component.nextjs.gallery">Image Component Demo</a>.</p>
<h3 id="remote-images">Remote images</h3>
<p>To use a remote image, the <code>src</code> property should be a URL string.</p>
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
<p>Since Next.js does not have access to remote files during the build process, you'll need to provide the <a href="#/docs/app/api-reference/components/image#width-and-height"><code>width</code></a>, <a href="#/docs/app/api-reference/components/image#width-and-height"><code>height</code></a> and optional <a href="#/docs/app/api-reference/components/image#blurdataurl"><code>blurDataURL</code></a> props manually.</p>
<p>The <code>width</code> and <code>height</code> attributes are used to infer the correct aspect ratio of image and avoid layout shift from the image loading in. The <code>width</code> and <code>height</code> do <em>not</em> determine the rendered size of the image file.</p>
<p>To safely allow optimizing images, define a list of supported URL patterns in <code>next.config.js</code>. Be as specific as possible to prevent malicious usage. For example, the following configuration will only allow images from a specific AWS S3 bucket:</p>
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
<h3 id="theme-detection">Theme detection</h3>
<p>If you want to display a different image for light and dark mode, you can create a new component that wraps two <code>&lt;Image&gt;</code> components and reveals the correct one based on a CSS media query.</p>
<pre data-lang='css title="components/theme-image.module.css"'><code>.imgDark {
  display: none;
}

@media (prefers-color-scheme: dark) {
  .imgLight {
    display: none;
  }
  .imgDark {
    display: unset;
  }
}</code></pre>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="components/theme-image.tsx"'><code>import styles from './theme-image.module.css'
import Image, { ImageProps } from 'next/image'

type Props = Omit&lt;ImageProps, 'src' | 'preload' | 'loading'&gt; &amp; {
  srcLight: string
  srcDark: string
}

const ThemeImage = (props: Props) =&gt; {
  const { srcLight, srcDark, ...rest } = props

  return (
    &lt;&gt;
      &lt;Image {...rest} src={srcLight} className={styles.imgLight} /&gt;
      &lt;Image {...rest} src={srcDark} className={styles.imgDark} /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="components/theme-image.js"'><code>import styles from './theme-image.module.css'
import Image from 'next/image'

const ThemeImage = (props) =&gt; {
  const { srcLight, srcDark, ...rest } = props

  return (
    &lt;&gt;
      &lt;Image {...rest} src={srcLight} className={styles.imgLight} /&gt;
      &lt;Image {...rest} src={srcDark} className={styles.imgDark} /&gt;
    &lt;/&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The default behavior of <code>loading="lazy"</code> ensures that only the correct image is loaded. You cannot use <code>preload</code> or <code>loading="eager"</code> because that would cause both images to load. Instead, you can use <a href="https://developer.mozilla.org/docs/Web/API/HTMLImageElement/fetchPriority"><code>fetchPriority="high"</code></a>.</p>
</blockquote>
<p>Try it out:</p>
<ul>
<li><a href="https://image-component.nextjs.gallery/theme">Demo light/dark mode theme detection</a></li>
</ul>
<h3 id="art-direction">Art direction</h3>
<p>If you want to display a different image for mobile and desktop, sometimes called <a href="https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images#art_direction">Art Direction</a>, you can provide different <code>src</code>, <code>width</code>, <code>height</code>, and <code>quality</code> props to <code>getImageProps()</code>.</p>
<pre data-lang='jsx title="app/page.js"'><code>import { getImageProps } from 'next/image'

export default function Home() {
  const common = { alt: 'Art Direction Example', sizes: '100vw' }
  const {
    props: { srcSet: desktop },
  } = getImageProps({
    ...common,
    width: 1440,
    height: 875,
    quality: 80,
    src: '/desktop.jpg',
  })
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({
    ...common,
    width: 750,
    height: 1334,
    quality: 70,
    src: '/mobile.jpg',
  })

  return (
    &lt;picture&gt;
      &lt;source media="(min-width: 1000px)" srcSet={desktop} /&gt;
      &lt;source media="(min-width: 500px)" srcSet={mobile} /&gt;
      &lt;img {...rest} style={{ width: '100%', height: 'auto' }} /&gt;
    &lt;/picture&gt;
  )
}</code></pre>
<h3 id="background-css">Background CSS</h3>
<p>You can even convert the <code>srcSet</code> string to the <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/image/image-set"><code>image-set()</code></a> CSS function to optimize a background image.</p>
<pre data-lang='jsx title="app/page.js"'><code>import { getImageProps } from 'next/image'

function getBackgroundImage(srcSet = '') {
  const imageSet = srcSet
    .split(', ')
    .map((str) =&gt; {
      const [url, dpi] = str.split(' ')
      return \`url("\${url}") \${dpi}\`
    })
    .join(', ')
  return \`image-set(\${imageSet})\`
}

export default function Home() {
  const {
    props: { srcSet },
  } = getImageProps({ alt: '', width: 128, height: 128, src: '/img.png' })
  const backgroundImage = getBackgroundImage(srcSet)
  const style = { height: '100vh', width: '100vw', backgroundImage }

  return (
    &lt;main style={style}&gt;
      &lt;h1&gt;Hello World&lt;/h1&gt;
    &lt;/main&gt;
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
<td><code>v16.1.7</code></td>
<td><code>maximumDiskCacheSize</code> configuration added.</td>
</tr>
<tr>
<td><code>v16.1.2</code></td>
<td><code>maximumResponseBody</code> configuration added.</td>
</tr>
<tr>
<td><code>v16.0.0</code></td>
<td><code>qualities</code> default configuration changed to <code>[75]</code>, <code>preload</code> prop added, <code>priority</code> prop deprecated, <code>dangerouslyAllowLocalIP</code> config added, <code>maximumRedirects</code> config added.</td>
</tr>
<tr>
<td><code>v15.3.0</code></td>
<td><code>remotePatterns</code> added support for array of <code>URL</code> objects.</td>
</tr>
<tr>
<td><code>v15.0.0</code></td>
<td><code>contentDispositionType</code> configuration default changed to <code>attachment</code>.</td>
</tr>
<tr>
<td><code>v14.2.23</code></td>
<td><code>qualities</code> configuration added.</td>
</tr>
<tr>
<td><code>v14.2.15</code></td>
<td><code>decoding</code> prop added and <code>localPatterns</code> configuration added.</td>
</tr>
<tr>
<td><code>v14.2.14</code></td>
<td><code>remotePatterns.search</code> prop added.</td>
</tr>
<tr>
<td><code>v14.2.0</code></td>
<td><code>overrideSrc</code> prop added.</td>
</tr>
<tr>
<td><code>v14.1.0</code></td>
<td><code>getImageProps()</code> is stable.</td>
</tr>
<tr>
<td><code>v14.0.0</code></td>
<td><code>onLoadingComplete</code> prop and <code>domains</code> config deprecated.</td>
</tr>
<tr>
<td><code>v13.4.14</code></td>
<td><code>placeholder</code> prop support for <code>data:/image...</code></td>
</tr>
<tr>
<td><code>v13.2.0</code></td>
<td><code>contentDispositionType</code> configuration added.</td>
</tr>
<tr>
<td><code>v13.0.6</code></td>
<td><code>ref</code> prop added.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td>The <code>next/image</code> import was renamed to <code>next/legacy/image</code>. The <code>next/future/image</code> import was renamed to <code>next/image</code>. A <a href="#/docs/app/guides/upgrading/codemods#next-image-to-legacy-image">codemod is available</a> to safely and automatically rename your imports. <code>&lt;span&gt;</code> wrapper removed. <code>layout</code>, <code>objectFit</code>, <code>objectPosition</code>, <code>lazyBoundary</code>, <code>lazyRoot</code> props removed. <code>alt</code> is required. <code>onLoadingComplete</code> receives reference to <code>img</code> element. Built-in loader config removed.</td>
</tr>
<tr>
<td><code>v12.3.0</code></td>
<td><code>remotePatterns</code> and <code>unoptimized</code> configuration is stable.</td>
</tr>
<tr>
<td><code>v12.2.0</code></td>
<td>Experimental <code>remotePatterns</code> and experimental <code>unoptimized</code> configuration added. <code>layout="raw"</code> removed.</td>
</tr>
<tr>
<td><code>v12.1.1</code></td>
<td><code>style</code> prop added. Experimental support for <code>layout="raw"</code> added.</td>
</tr>
<tr>
<td><code>v12.1.0</code></td>
<td><code>dangerouslyAllowSVG</code> and <code>contentSecurityPolicy</code> configuration added.</td>
</tr>
<tr>
<td><code>v12.0.9</code></td>
<td><code>lazyRoot</code> prop added.</td>
</tr>
<tr>
<td><code>v12.0.0</code></td>
<td><code>formats</code> configuration added.&lt;br /&gt;AVIF support added.&lt;br /&gt;Wrapper <code>&lt;div&gt;</code> changed to <code>&lt;span&gt;</code>.</td>
</tr>
<tr>
<td><code>v11.1.0</code></td>
<td><code>onLoadingComplete</code> and <code>lazyBoundary</code> props added.</td>
</tr>
<tr>
<td><code>v11.0.0</code></td>
<td><code>src</code> prop support for static import.&lt;br /&gt;<code>placeholder</code> prop added.&lt;br /&gt;<code>blurDataURL</code> prop added.</td>
</tr>
<tr>
<td><code>v10.0.5</code></td>
<td><code>loader</code> prop added.</td>
</tr>
<tr>
<td><code>v10.0.1</code></td>
<td><code>layout</code> prop added.</td>
</tr>
<tr>
<td><code>v10.0.0</code></td>
<td><code>next/image</code> introduced.</td>
</tr>
</tbody></table>
`
})
