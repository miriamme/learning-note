registerDocument("/docs/pages/api-reference/components/image-legacy", {
  ko: `<blockquote>
<p>이것은 레거시 API이고 더 이상 추천되지 않습니다. 그것은 아직도 뒤에 오는 겸용성을 위해 지원됩니다.</p>
</blockquote>
<p>Next.js 13, <code>next/image</code> 컴포넌트는 성능과 개발자 경험을 모두 개선하기 위해 rewritten이었습니다. 백그라운드 호환 업그레이드 솔루션을 제공하기 위해 이전 <code>next/image</code>은 <code>next/legacy/image</code>로 이름을 변경했습니다.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p><code>next/legacy/image</code>은 deprecated이며 Next.js의 미래 버전에서 제거됩니다. 대신 <a href="#/docs/app/api-reference/components/image">next/image</a>를 사용하십시오.</p>
</blockquote>
<h2 id="comparison">비교</h2>
<p><code>next/legacy/image</code>과 비교하면 새로운 <code>next/image</code> 컴포넌트는 다음과 같은 변경 사항이 있습니다.</p>
<ul>
<li><code>&lt;span&gt;</code> 래퍼를 기본 계산된 종횡비의 호의 <code>&lt;img&gt;</code> 주위에 제거 <a href="https://caniuse.com/mdn-html_elements_img_aspect_ratio_computed_from_attributes">↗ native computed aspect ratio</a></li>
<li>Canonical <code>style</code> prop에 대한 지원 추가<ul>
<li><code>style</code> 또는 <code>className</code>의 호의 <code>layout</code> 버퍼 제거</li>
<li><code>style</code> 또는 <code>className</code>의 호의 <code>objectFit</code> 버퍼 제거</li>
<li><code>style</code> 또는 <code>className</code>의 호의 <code>objectPosition</code> 버퍼 제거</li>
</ul>
</li>
<li><code>IntersectionObserver</code>을 기본 지연 로딩의 호의로 제거 <a href="https://caniuse.com/loading-lazy-attr">↗ native lazy loading</a><ul>
<li><code>lazyBoundary</code> prop을 기본 상응이 없기 때문에 제거하십시오.</li>
<li><code>lazyRoot</code> prop을 기본 상응이 없기 때문에 제거하십시오.</li>
</ul>
</li>
<li><a href="#/docs/pages/api-reference/components/image-legacy#loader">loader</a> prop의 호의 <code>loader</code> config 제거</li>
<li>선택 사항에서 <code>alt</code> prop을 변경</li>
<li><code>onLoadingComplete</code> 콜백을 변경하여 <code>&lt;img&gt;</code> 엘리먼트에 대한 참조를 수신</li>
</ul>
<h2 id="required-props">필수 프로 버</h2>
<p><code>&lt;Image /&gt;</code> 컴포넌트는 다음과 같은 속성을 요구합니다.</p>
<h3 id="src">src</h3>
<p>다음 중 하나가 있어야 합니다.</p>
<ul>
<li>statically 가져오기 된 이미지 파일 <a href="#/docs/pages/api-reference/components/image#src">↗ statically imported</a></li>
<li>경로 문자열. 이것은 절대 외부 URL, 또는 <a href="#/docs/pages/api-reference/components/image-legacy#loader">loader</a> prop 또는 <a href="#/docs/pages/api-reference/components/image-legacy#loader-configuration">loader configuration</a>에 따라 내부 경로 일 수 있습니다.</li>
</ul>
<p>기본 <a href="#/docs/pages/api-reference/components/image-legacy#loader">로더</a>를 사용할 때, 소스 이미지에 대한 다음을 고려하십시오.</p>
<ul>
<li>src가 외부 URL일 때, RemotePatterns를 구성해야 합니다. <a href="#/docs/pages/api-reference/components/image-legacy#remote-patterns">↗ remotePatterns</a></li>
<li>src가 애니메이션 또는 알려진 형식이 아닙니다 (JPEG, PNG, WebP, AVIF, GIF) 이미지는 as-is를 제공 할 것입니다 <a href="#/docs/pages/api-reference/components/image-legacy#animated-images">↗ animated</a></li>
<li>src는 SVG 형식이면 <code>unoptimized</code> 또는 <code>dangerouslyAllowSVG</code>가 활성화되지 않는 한 차단됩니다.</li>
</ul>
<h3 id="width">폭</h3>
<p><code>width</code> 속성은 <a href="#/docs/pages/api-reference/components/image-legacy#layout">layout</a> 및 <a href="#/docs/pages/api-reference/components/image-legacy#sizes">sizes</a> 속성에 따라 픽셀의 렌더링 <code>width</code> 또는 원본 <code>width</code>을 나타냅니다.</p>
<p><code>layout="intrinsic"</code> 또는 <code>layout="fixed"</code>를 사용할 때 <code>width</code> 속성은 픽셀에서 렌더링 된 <code>width</code>를 나타냅니다. 그래서 큰 이미지가 나타납니다.</p>
<p><code>layout="responsive"</code>, <code>layout="fill"</code>를 사용할 때 <code>width</code> 속성은 픽셀의 원래 <code>width</code>를 나타냅니다. 따라서 측면 비율에 영향을 줄 것입니다.</p>
<p><code>width</code> 속성은 기본적으로 가져오기 된 이미지 또는 <code>layout="fill"</code>를 제외하고는 필요합니다. <a href="#/docs/pages/api-reference/components/image#src">↗ statically imported images</a></p>
<h3 id="height">높이</h3>
<p><code>height</code> 속성은 <a href="#/docs/pages/api-reference/components/image-legacy#layout">layout</a> 및 <a href="#/docs/pages/api-reference/components/image-legacy#sizes">sizes</a> 속성에 따라 픽셀의 렌더링 <code>height</code> 또는 원본 <code>height</code>을 나타냅니다.</p>
<p><code>layout="intrinsic"</code> 또는 <code>layout="fixed"</code>를 사용할 때 <code>height</code> 속성은 픽셀에서 렌더링 된 <code>height</code>를 나타냅니다. 그래서 큰 이미지가 나타납니다.</p>
<p><code>layout="responsive"</code>, <code>layout="fill"</code>를 사용할 때 <code>height</code> 속성은 픽셀의 원래 <code>height</code>를 나타냅니다. 따라서 측면 비율에 영향을 줄 것입니다.</p>
<p><code>height</code> 속성은 기본적으로 가져오기 된 이미지 또는 <code>layout="fill"</code>를 제외하고는 필요합니다. <a href="#/docs/pages/api-reference/components/image#src">↗ statically imported images</a></p>
<h2 id="optional-props">옵션 프로퍼</h2>
<p><code>&lt;Image /&gt;</code> 컴포넌트는 필요한 그 이상의 추가 속성을 허용합니다. 이 섹션은 이미지 컴포넌트의 가장 일반적으로 사용 된 속성을 설명합니다. 고급 프로브 섹션에서 더 드문 사용 속성에 대한 세부 정보를 찾으십시오. <a href="#/docs/pages/api-reference/components/image-legacy#advanced-props">↗ 고급 프로 버</a></p>
<h3 id="layout">레이아웃</h3>
<p>viewport 변경 크기로 이미지의 레이아웃 동작.</p>
<table>
<thead>
<tr>
<th><code>layout</code></th>
<th>동작 방식</th>
<th><code>srcSet</code></th>
<th><code>sizes</code></th>
<th>래퍼와 sizer가</th>
</tr>
</thead>
<tbody><tr>
<td><code>intrinsic</code> (과태)</td>
<td>컨테이너의 너비에 맞게 아래로 스케일, 이미지 크기까지</td>
<td><code>1x</code>, <code>2x</code> (이미지 크기에 따라) <a href="#/docs/pages/api-reference/components/image-legacy#image-sizes">↗ imageSizes</a></td>
<td>N/A</td>
<td>예</td>
</tr>
<tr>
<td><code>fixed</code></td>
<td><code>width</code> 및 <code>height</code>에 정확히 크기</td>
<td><code>1x</code>, <code>2x</code> (이미지 크기에 따라) <a href="#/docs/pages/api-reference/components/image-legacy#image-sizes">↗ imageSizes</a></td>
<td>N/A</td>
<td>예</td>
</tr>
<tr>
<td><code>responsive</code></td>
<td>컨테이너의 너비에 맞게 스케일</td>
<td><code>640w</code>, <code>750w</code>, ... <code>2048w</code>, <code>3840w</code> (이미지 크기 및 장치 크기에 따라) <a href="#/docs/pages/api-reference/components/image-legacy#image-sizes">↗ imageSizes</a> <a href="#/docs/pages/api-reference/components/image-legacy#device-sizes">↗ deviceSizes</a></td>
<td><code>100vw</code></td>
<td>예</td>
</tr>
<tr>
<td><code>fill</code></td>
<td>컨테이너를 채우기 위해 X와 Y 축 모두에서 성장</td>
<td><code>640w</code>, <code>750w</code>, ... <code>2048w</code>, <code>3840w</code> (이미지 크기 및 장치 크기에 따라) <a href="#/docs/pages/api-reference/components/image-legacy#image-sizes">↗ imageSizes</a> <a href="#/docs/pages/api-reference/components/image-legacy#device-sizes">↗ deviceSizes</a></td>
<td><code>100vw</code></td>
<td>예</td>
</tr>
</tbody></table>
<ul>
<li><code>intrinsic</code> 레이아웃 데모 (기본) <a href="https://image-legacy-component.nextjs.gallery/layout-intrinsic">↗ intrinsic layout 데모 (기본값)</a><ul>
<li><code>intrinsic</code>이 되면, 이미지는 더 작은 뷰포트를 위해 아래로 치수를 잽니다, 그러나 더 큰 전망포트를 위한 본래 차원을 유지합니다.</li>
</ul>
</li>
<li><code>fixed</code> 레이아웃 데모 <a href="https://image-legacy-component.nextjs.gallery/layout-fixed">↗ 수정 된 레이아웃</a><ul>
<li><code>fixed</code>이면 이미지 치수는 기본 <code>img</code> 요소와 유사하게 viewport 변경 (응답 없음)로 변경되지 않습니다.</li>
</ul>
</li>
<li><code>responsive</code> 레이아웃 데모 <a href="https://image-legacy-component.nextjs.gallery/layout-responsive">↗ responsive layout 데모</a><ul>
<li><code>responsive</code>이 되면, 이미지는 더 작은 뷰포트를 위해 아래로 치수를 잽니다 그리고 더 큰 뷰포트를 위해 가늠자.</li>
<li>부모 요소가 스타일 시트에서 <code>display: block</code>을 사용합니다.</li>
</ul>
</li>
<li><code>fill</code> 레이아웃 <a href="https://image-legacy-component.nextjs.gallery/layout-fill">데모</a><ul>
<li><code>fill</code>이면, 이미지는 모체 요소의 크기에 너비와 높이를 모두 뻗어 모체 요소가 상대적이다.</li>
<li>이것은 보통 <a href="#/docs/pages/api-reference/components/image-legacy#objectfit">objectFit</a> 재산과 결합됩니다.</li>
<li>부모 요소가 스타일 시트에 <code>position: relative</code>을 제공합니다.</li>
</ul>
</li>
<li><a href="https://image-legacy-component.nextjs.gallery/background">데모 배경 이미지</a></li>
</ul>
<h3 id="loader">로더</h3>
<p>URL을 해결하는 데 사용되는 사용자 정의 기능. <code>next.config.js</code>의 <code>images</code> 섹션에서 정의 된 기본 로더를 강조하는 이미지 컴포넌트의 prop로 로더를 설정. <a href="#/docs/pages/api-reference/components/image-legacy#loader-configuration">↗ images section of next.config.js</a></p>
<p>A <code>loader</code>은 이미지의 URL 문자열을 반환하는 함수이며, 다음 매개 변수를 부여합니다.</p>
<ul>
<li><a href="#/docs/pages/api-reference/components/image-legacy#src"><code>src</code></a></li>
<li><a href="#/docs/pages/api-reference/components/image-legacy#width"><code>width</code></a></li>
<li><a href="#/docs/pages/api-reference/components/image-legacy#quality"><code>quality</code></a></li>
</ul>
<p>다음은 사용자 정의 로더를 사용하는 예입니다.</p>
<pre data-lang="js"><code>import Image from 'next/legacy/image'

const myLoader = ({ src, width, quality }) =&gt; {
  return \`https://example.com/\${src}?w=\${width}&amp;q=\${quality || 75}\`
}

const MyImage = (props) =&gt; {
  return (
    &lt;Image
      loader={myLoader}
      src="me.png"
      alt="Picture of the author"
      width={500}
      height={500}
    /&gt;
  )
}</code></pre>
<h3 id="sizes">크기</h3>
<p>이미지가 다른 점에 있을지에 대한 정보를 제공하는 문자열. <code>sizes</code>의 값은 <code>layout="responsive"</code> 또는 <code>layout="fill"</code>을 사용하여 이미지에 크게 영향을 줄 것입니다. <code>layout="intrinsic"</code> 또는 <code>layout="fixed"</code>를 사용하여 이미지에 대해 무시될 것입니다.</p>
<p><code>sizes</code> 속성은 이미지 성능과 관련된 두 가지 중요한 목적을 제공합니다.</p>
<p>먼저 <code>sizes</code>의 값은 브라우저에서 사용되며 <code>next/legacy/image</code>의 자동 생성된 소스 세트에서 다운로드할 이미지의 크기를 결정합니다. 브라우저가 선택되면, 아직 페이지의 이미지의 크기를 알 수 없습니다, 그래서 그것은 같은 크기 또는 뷰 포트보다 더 큰 이미지 선택. <code>sizes</code> 속성은 이미지가 실제로 풀 스크린보다 작을 것이라는 브라우저를 알려줍니다. <code>sizes</code> 값을 지정하지 않으면 <code>100vw</code> (풀 스크린 폭)의 기본 값이 사용됩니다.</p>
<p>둘째, <code>sizes</code> 값은 파삭하고 자동 생성 소스 세트의 값을 트리밍하는 데 사용됩니다. <code>sizes</code> 속성에는 <code>50vw</code>와 같은 <code>sizes</code>이 포함되어 있으면, 뷰포트 너비의 비율을 나타내는 소스 세트는 너무 작을 필요가있는 모든 값을 포함하지 못하는 데 트리밍됩니다.</p>
<p>예를 들어, 스타일링을 알고 있다면 모바일 장치에서 전체 폭이 생기는 이미지를 일으킬 것입니다. 태블릿의 2 개의 칼럼 레이아웃과 데스크톱 디스플레이의 3 개의 컬럼 레이아웃이 있습니다. 다음과 같은 크기 속성이 포함되어야합니다.</p>
<pre data-lang="js"><code>import Image from 'next/legacy/image'
const Example = () =&gt; (
  &lt;div className="grid-element"&gt;
    &lt;Image
      src="/example.png"
      layout="fill"
      sizes="(max-width: 768px) 100vw,
              (max-width: 1200px) 50vw,
              33vw"
    /&gt;
  &lt;/div&gt;
)</code></pre>
<p>이 예제 <code>sizes</code> 성능 메트릭에 극적 영향을 미칠 수 있습니다. <code>33vw</code> <code>sizes</code>이 없다면 서버에서 선택한 이미지는 3배가 될 수 있기 때문에 넓습니다. 파일 크기는 <code>sizes</code>없이 폭의 광장에 비례하므로 사용자는 필요한 9 배 더 큰 이미지가 다운로드됩니다.</p>
<p><code>srcset</code> 및 <code>sizes</code>에 대해 자세히 알아보기:</p>
<ul>
<li><a href="https://web.dev/learn/design/responsive-images/#sizes">web.dev</a></li>
<li><a href="https://developer.mozilla.org/docs/Web/HTML/Element/img#attr-sizes">mdn</a></li>
</ul>
<h3 id="quality">품질</h3>
<p>최적화된 이미지의 품질, <code>100</code> 사이 정수는 최고의 품질입니다. 기본값은 <code>75</code>입니다.</p>
<h3 id="priority">이름 *</h3>
<p>사실, 이미지는 높은 <code>priority</code> 및 사전 로드로 간주됩니다. 지연 로딩은 <code>priority</code>을 사용하여 이미지를 자동으로 비활성화합니다. <a href="https://web.dev/preload-responsive-images/">↗ preload</a></p>
<p>큰 Contentful Paint (LCP) 요소로 검출 된 이미지에 <code>priority</code> 속성을 사용해야 합니다. 다른 이미지로 여러 <code>priority</code> 이미지를 가지고 적합 할 수 있으며 다른 뷰 포트 크기에 LCP 요소가 될 수 있습니다. <a href="https://nextjs.org/learn/seo/web-performance/lcp">↗ 가장 큰 Contentful Paint (LCP)</a></p>
<p>이미지가 접안될 때만 사용되어야 합니다. <code>false</code>에 과태.</p>
<h3 id="placeholder">placeholder</h3>
<p>이미지가 로딩 중에는 사용하려는 위주자는 <code>blur</code> 또는 <code>empty</code>입니다. <code>empty</code>로 기본값을 설정합니다.</p>
<p><code>blur</code>이 <a href="#/docs/pages/api-reference/components/image-legacy#blurdataurl">blurDataURL</a> 속성이 위주로 사용될 때. <code>src</code>가 정적 가져오기에서 객체인지 <code>.jpg</code>, <code>.png</code>, <code>.webp</code> 또는 <code>.avif</code>이면 <code>blurDataURL</code>가 자동으로 채워집니다. <a href="#/docs/pages/api-reference/components/image#src">↗ static import</a></p>
<p>동적 이미지의 경우 <a href="#/docs/pages/api-reference/components/image-legacy#blurdataurl">blurDataURL</a> 속성을 제공해야 합니다. <a href="https://github.com/joe-bell/plaiceholder">Plaiceholder</a>와 같은 솔루션은 <code>base64</code> 세대에 도움이 될 수 있습니다.</p>
<p><code>empty</code>이 되면, 이미지가 로딩되는 동안, <code>empty</code> 공간만 없을 것입니다.</p>
<p>그것을 시도:</p>
<ul>
<li><code>blur</code> 위주자를 데모하세요 <a href="https://image-legacy-component.nextjs.gallery/placeholder">↗ blur placeholder 데모</a></li>
<li><code>blurDataURL</code> prop과 함께 shimmer 효과를 데모 <a href="https://image-legacy-component.nextjs.gallery/shimmer">↗ blurDataURL prop과 shimmer 효과를 데모하십시오.</a></li>
<li><code>blurDataURL</code> prop의 색상 효과를 데모 <a href="https://image-legacy-component.nextjs.gallery/color">↗ blurDataURL prop과 색상 효과를 데모</a></li>
</ul>
<h2 id="advanced-props">고급 프로 버</h2>
<p>일부 경우에 더 고급 사용이 필요할 수 있습니다. <code>&lt;Image /&gt;</code> 컴포넌트는 선택적으로 다음 고급 속성을 받아들입니다.</p>
<h3 id="style">이름 *</h3>
<p>CSS 스타일을 밑으로 이미지 요소로 전달할 수 있습니다. <a href="https://developer.mozilla.org/docs/Web/HTML/Element/style">↗ passing CSS styles</a></p>
<p>모든 <code>layout</code> 모드는 이미지 요소에 자신의 스타일을 적용하고,이 자동 스타일은 <code>style</code> prop에 대한 선행을합니다.</p>
<p><code>width</code>과 <code>height</code> 프로퍼가 스타일링과 상호 작용할 수 있다는 것을 염두에 두십시오. 이미지 <code>width</code>을 수정하려면 <code>height="auto"</code> 스타일을 설정해야하거나 이미지를 찡그림할 것입니다.</p>
<h3 id="objectfit">objectFit</h3>
<p><code>layout="fill"</code>을 사용할 때 이미지가 부모 컨테이너에 어떻게 맞을 것인가를 결정합니다.</p>
<p><code>src</code> 이미지의 객체-fit CSS 속성에 전달됩니다. <a href="https://developer.mozilla.org/docs/Web/CSS/object-fit">↗ object-fit CSS property</a></p>
<h3 id="objectposition">objectPosition</h3>
<p><code>layout="fill"</code>을 사용할 때 이미지가 부모 요소 안에 위치하는 방법을 결정합니다.</p>
<p>이 값은 이미지에 적용된 객체 위치 CSS 속성에 전달됩니다. <a href="https://developer.mozilla.org/docs/Web/CSS/object-position">↗ object-position CSS property</a></p>
<h3 id="onloadingcomplete">onLoadingComplete</h3>
<p>이미지가 완전히 로드되면 호출 된 콜백 함수는 <a href="#/docs/pages/api-reference/components/image-legacy#placeholder">placeholder</a>가 제거되었습니다.</p>
<p><code>onLoadingComplete</code> 함수는 다음과 같은 속성을 가진 객체를 하나의 매개 변수를 허용합니다.</p>
<ul>
<li><a href="https://developer.mozilla.org/docs/Web/API/HTMLImageElement/naturalWidth"><code>naturalWidth</code></a></li>
<li><a href="https://developer.mozilla.org/docs/Web/API/HTMLImageElement/naturalHeight"><code>naturalHeight</code></a></li>
</ul>
<h3 id="loading">loading</h3>
<p>이미지의 로딩 동작. <code>lazy</code>에 기본값.</p>
<p><code>lazy</code>이면, 이미지가 뷰포트에서 계산된 거리를 도달할 때까지 끊어지게 됩니다.</p>
<p><code>eager</code>이면 이미지를 즉시 로드합니다.</p>
<p><a href="https://developer.mozilla.org/docs/Web/HTML/Element/img#attr-loading">더 알아보기</a></p>
<h3 id="blurdataurl">blurDataURL</h3>
<p><code>src</code> 이미지가 성공적으로 로드하기 전에 위주 이미지로 사용되는 데이터 URL. <a href="#/docs/pages/api-reference/components/image-legacy#placeholder">placeholder="blur"</a>와 결합하면만 효과가 발생합니다. <a href="https://developer.mozilla.org/docs/Web/HTTP/Basics_of_HTTP/Data_URIs">↗ Data URL</a></p>
<p>base64 인코딩된 이미지이어야 합니다. 확대되고 흐릿하게 될 것이며, 매우 작은 이미지 (10px 이하)가 권장됩니다. 위주로 더 큰 이미지를 포함하면 애플리케이션 성능을 해칠 수 있습니다.</p>
<p>그것을 시도:</p>
<ul>
<li><a href="https://image-legacy-component.nextjs.gallery/placeholder">기본 blurDataURL prop 데모</a></li>
<li><code>blurDataURL</code> prop과 함께 shimmer 효과를 데모 <a href="https://image-legacy-component.nextjs.gallery/shimmer">↗ blurDataURL prop과 shimmer 효과를 데모하십시오.</a></li>
<li><code>blurDataURL</code> prop의 색상 효과를 데모 <a href="https://image-legacy-component.nextjs.gallery/color">↗ blurDataURL prop과 색상 효과를 데모</a></li>
</ul>
<p>이미지와 일치할 수 있는 견고한 컬러 데이터 URL을 생성할 수 있습니다. <a href="https://png-pixel.com">↗ generate a solid color Data URL</a></p>
<h3 id="lazyboundary">lazyBoundary</h3>
<p>문자열 (과 유사한 구문 마진 속성에) 이미지와 트리거 지연 로딩과 시청 포트의 교차점을 감지 하는 데 사용 되는 바인딩 상자 역할을. <code>"200px"</code>에 기본. <a href="#/docs/pages/api-reference/components/image-legacy#loading">↗ loading</a></p>
<p>이미지가 루트 문서 이외의 스크롤 가능한 부모 요소에 배열되면, 당신은 또한 게으른 루트 프로판을 할당해야 합니다. <a href="#/docs/pages/api-reference/components/image-legacy#lazyroot">↗ lazyRoot</a></p>
<p><a href="https://developer.mozilla.org/docs/Web/API/IntersectionObserver/rootMargin">더 알아보기</a></p>
<h3 id="lazyroot">lazyRoot</h3>
<p>React는 스크롤 가능한 부모 요소에 대한 응답을 나타냅니다. <code>null</code> (문서 뷰포트)에 기본값. <a href="https://react.dev/learn/referencing-values-with-refs">↗ Ref</a></p>
<p>Ref는 DOM 요소 또는 React 컴포넌트에 대한 응답을 반드시 수행해야 합니다. <a href="https://react.dev/reference/react/forwardRef">↗ forwards the Ref</a></p>
<p>DOM 요소에 대한 예제</p>
<pre data-lang="jsx"><code>import Image from 'next/legacy/image'
import React from 'react'

const Example = () =&gt; {
  const lazyRoot = React.useRef(null)

  return (
    &lt;div ref={lazyRoot} style={{ overflowX: 'scroll', width: '500px' }}&gt;
      &lt;Image lazyRoot={lazyRoot} src="/one.jpg" width="500" height="500" /&gt;
      &lt;Image lazyRoot={lazyRoot} src="/two.jpg" width="500" height="500" /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>React 컴포넌트에 대한 예제</p>
<pre data-lang="jsx"><code>import Image from 'next/legacy/image'
import React from 'react'

const Container = React.forwardRef((props, ref) =&gt; {
  return (
    &lt;div ref={ref} style={{ overflowX: 'scroll', width: '500px' }}&gt;
      {props.children}
    &lt;/div&gt;
  )
})

const Example = () =&gt; {
  const lazyRoot = React.useRef(null)

  return (
    &lt;Container ref={lazyRoot}&gt;
      &lt;Image lazyRoot={lazyRoot} src="/one.jpg" width="500" height="500" /&gt;
      &lt;Image lazyRoot={lazyRoot} src="/two.jpg" width="500" height="500" /&gt;
    &lt;/Container&gt;
  )
}</code></pre>
<p><a href="https://developer.mozilla.org/docs/Web/API/IntersectionObserver/root">더 알아보기</a></p>
<h3 id="unoptimized">unoptimized</h3>
<p>true일 경우, 소스 이미지는 <code>src</code>에서 품질, 크기, 또는 형식을 변경할 때 제공될 것입니다. <code>false</code>로 기본값을 설정합니다.</p>
<p>이것은 작은 이미지 (1KB 이하), 벡터 이미지 (SVG), 또는 애니메이션 이미지 (GIF)와 같은 최적화에서 혜택을받지 않는 이미지에 유용합니다.</p>
<pre data-lang="js"><code>import Image from 'next/image'

const UnoptimizedImage = (props) =&gt; {
  return &lt;Image {...props} unoptimized /&gt;
}</code></pre>
<p>Next.js 12.3.0 이후, 이 프로퍼는 다음 구성으로 <code>next.config.js</code>을 업데이트하여 모든 이미지에 할당될 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    unoptimized: true,
  },
}</code></pre>
<h2 id="other-props">다른 버팀대</h2>
<p><code>&lt;Image /&gt;</code> 컴포넌트의 다른 속성은 다음의 예외로 <code>img</code> 요소의 밑으로 전달됩니다.</p>
<ul>
<li><code>srcSet</code>. 대신 장치 크기를 사용하십시오. <a href="#/docs/pages/api-reference/components/image-legacy#device-sizes">↗ 제품 설명</a></li>
<li><code>ref</code>. 대신 <a href="#/docs/pages/api-reference/components/image-legacy#onloadingcomplete">onLoadingComplete</a>를 사용하십시오.</li>
<li><code>decoding</code>. 항상 <code>"async"</code>입니다.</li>
</ul>
<h2 id="configuration-options">구성 옵션</h2>
<h3 id="remote-patterns">원격 패턴</h3>
<p>악성 사용자로부터의 애플리케이션을 보호하려면, 구성은 외부 이미지를 사용하기 위해 필요합니다. 이 계정의 외부 이미지는 Next.js Image Optimization API에서 제공될 수 있습니다. 이 외부 이미지는 <code>next.config.js</code> 파일에 <code>remotePatterns</code> 속성으로 구성될 수 있으며 아래 그림과 같이:</p>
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
<blockquote>
<p>알아 두기</p>
<p>위의 예는 <code>next/legacy/image</code>의 <code>src</code> 속성을 <code>https://example.com/account123/</code>로 시작해야하며 쿼리 문자열이 없습니다. 다른 프로토콜, 호스트 이름, 포트 또는 일치 경로는 400 Bad Request에 응답합니다.</p>
</blockquote>
<p>아래는 <code>next.config.js</code> 파일에 <code>remotePatterns</code> 속성의 예입니다. 와일드 카드 패턴을 <code>hostname</code>에 사용하여:</p>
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
<blockquote>
<p>알아 두기</p>
<p>위의 예는 <code>next/legacy/image</code>의 <code>src</code> 속성을 <code>https://img1.example.com</code> 또는 <code>https://me.avatar.example.com</code> 또는 하위 도메인의 번호로 시작해야 합니다. 포트 또는 쿼리 문자열이있을 수 없습니다. 다른 프로토콜 또는 일치하지 않는 호스트 이름은 400 배의 요청으로 응답합니다.</p>
</blockquote>
<p>Wildcard 패턴은 <code>pathname</code>과 <code>hostname</code> 모두에 사용할 수 있으며 다음 구문이 있습니다.</p>
<ul>
<li><code>*</code>는 단일 경로 세그먼트 또는 하위 도메인과 일치</li>
<li><code>**</code>은 시작의 끝 또는 하위 도메인에서 경로 세그먼트의 수에 일치</li>
</ul>
<p><code>**</code> 구문은 패턴의 중간에 작동하지 않습니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>protocol</code>, <code>port</code>, <code>pathname</code>, <code>search</code>를 omitting하면 와일드카드 <code>**</code>가 부재됩니다. 이 경우 악의적인 행위를 허용하기 때문에 의도하지 않은 URL을 최적화 할 수 없습니다.</p>
</blockquote>
<p>아래는 검색을 사용하여 <code>next.config.js</code> 파일에 <code>remotePatterns</code> 속성의 예입니다.</p>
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
<blockquote>
<p>알아 두기</p>
<p>위의 예는 <code>next/legacy/image</code>의 <code>src</code> 속성을 <code>https://assets.example.com</code>로 시작해야하며 정확한 쿼리 문자열 <code>?v=1727111025337</code>가 있어야 합니다. 다른 프로토콜이나 쿼리 문자열은 400 Bad Request와 응답합니다.</p>
</blockquote>
<h3 id="domains">도메인</h3>
<blockquote>
<p><strong>Warning:</strong></p>
<p>Next.js 14 이후 Deprecated in strict <a href="#/docs/pages/api-reference/components/image-legacy#remote-patterns">remotePatterns</a> in 호의로 악성 사용자로부터 애플리케이션을 보호하기 위해. 만 사용 <code>domains</code> 당신이 도메인에서 제공하는 모든 콘텐츠를 소유하는 경우.</p>
</blockquote>
<p><a href="#/docs/pages/api-reference/components/image-legacy#remote-patterns">remotePatterns</a>과 마찬가지로 <code>domains</code> 구성은 외부 이미지의 허용된 hostnames 목록을 제공 할 수 있습니다.</p>
<p>그러나 <code>domains</code> 구성은 와일드 카드 패턴 매칭을 지원하지 않으며 프로토콜, 포트 또는 패스명 제한이 없습니다.</p>
<p><code>next.config.js</code> 파일에 <code>domains</code> 속성의 예입니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    domains: ['assets.acme.com'],
  },
}</code></pre>
<h3 id="loader-configuration">Loader Configuration</h3>
<p>Next.js 내장 이미지 최적화 API를 사용하여 이미지를 최적화하려는 경우 <code>loader</code> 및 <code>path</code> 접두사를 <code>next.config.js</code> 파일에 구성할 수 있습니다. 이것은 이미지 <a href="#/docs/pages/api-reference/components/image-legacy#src">src</a>에 상대 URL을 사용 하 여 자동으로 당신의 공급자에 대 한 올바른 절대 URL을 생성 합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    loader: 'imgix',
    path: 'https://example.com/myaccount/',
  },
}</code></pre>
<h4 id="customizing-the-built-in-image-path">내장 이미지 경로 지정</h4>
<p>기본 로더로 <code>path</code>은 최적화된 이미지에 대한 <code>next/legacy/image</code>가 사용하는 URL을 설정합니다. <code>path</code>의 기본 값은 <code>/_next/image</code>입니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    path: '/my-prefix/_next/image',
  },
}</code></pre>
<p>위 예시로 <code>next/legacy/image</code>는 <code>/my-prefix/_next/image?url=...&amp;w=...&amp;q=...</code>와 같은 <code>src</code> 값을 렌더링합니다.</p>
<p><code>path</code>은 Next.js가 내장된 이미지 최적화를 제공하지 않습니다. 서버는 항상 <code>/_next/image</code>에서, 당신이 한 세트를 한 경우에 <a href="#/docs/pages/api-reference/config/next-config-js/basePath">basePath</a>로 접힌. Next.js는 <code>basePath</code>를 사용자 정의 <code>path</code>에 추가하지 않습니다. <code>path</code>을 변경할 때, 다음의 앞에 뭔가.js, 역 프록시 또는 CDN과 같은, 같은 <code>path</code>에 <code>/_next/image</code>에 대한 요청을 경로에 같은 쿼리 문자열을 <code>&lt;basePath&gt;/_next/image</code>로 설정하면 <code>basePath</code>. 그렇지 않으면 그 요청은 <code>404</code>를 반환합니다.</p>
<p><code>imgix</code>, <code>cloudinary</code>, <code>akamai</code>, <code>path</code>와 같은 내장 로더가 대신 공급자의 기본 URL이며, 필요합니다. <a href="#/docs/pages/api-reference/components/image-legacy#built-in-loaders">↗ built-in loader</a></p>
<h3 id="built-in-loaders">내장 로더</h3>
<p>다음 이미지 최적화 클라우드 제공업체는 다음을 포함합니다:</p>
<ul>
<li>기본값: <code>next dev</code>, <code>next start</code> 또는 사용자 정의 서버로 자동으로 작동</li>
<li><a href="https://vercel.com">Vercel</a>: Vercel에 배포할 때 자동으로 작동하며 구성이 필요하지 않습니다. 자세히 알아보기 <a href="https://vercel.com/docs/image-optimization?utm_source=next-site&amp;utm_medium=docs&amp;utm_campaign=next-website">↗ 더 알아보기</a></li>
<li><a href="https://www.imgix.com">Imgix</a>: <code>loader: 'imgix'</code>의</li>
<li>낭만주의: <code>loader: 'cloudinary'</code> <a href="https://cloudinary.com">↗ Cloudinary</a></li>
<li>아카마이: <code>loader: 'akamai'</code> <a href="https://www.akamai.com">↗ Akamai</a></li>
<li>사용자 정의: <a href="#/docs/pages/api-reference/components/image-legacy#loader">로더</a>: 'custom'는 <code>next/legacy/image</code> 컴포넌트에 로드러 버퍼를 구현하여 사용자 정의 클라우드 공급자를 사용합니다.</li>
</ul>
<p>다른 공급자가 필요하면 <a href="#/docs/pages/api-reference/components/image-legacy#loader">loader</a> prop을 <code>next/legacy/image</code>로 사용할 수 있습니다.</p>
<blockquote>
<p>이미지는 <a href="#/docs/pages/guides/static-exports">output: 'export'</a>을 사용하여 빌드 시간에 최적화 할 수 없습니다, 주문형. <code>next/legacy/image</code>를 <code>output: 'export'</code>로 사용하려면 기본보다 다른 로더를 사용해야 합니다. 토론에서 더 많은 것을 읽으십시오. <a href="https://github.com/vercel/next.js/discussions/19065">↗ Read more in the discussion.</a></p>
</blockquote>
<h2 id="advanced">지원하다</h2>
<p>다음 구성은 고급 사용 사례를 위해 보통 필요하지 않습니다. 아래의 속성을 구성하려면 다음의 변경 사항을 override합니다.js 기본값은 향후 업데이트.</p>
<h3 id="device-sizes">제품 설명</h3>
<p>예상된 장치 너비를 사용자의 경우 <code>deviceSizes</code> 속성을 사용하여 장치 너비 Breakpoints 목록을 <code>next.config.js</code>로 지정할 수 있습니다. <code>next/legacy/image</code> 컴포넌트이 <code>layout="responsive"</code> 또는 <code>layout="fill"</code>를 사용하면 올바른 이미지가 사용자의 장치에 제공됩니다.</p>
<p>구성이 제공되지 않으면 아래 기본값은 사용됩니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
}</code></pre>
<h3 id="image-sizes">이미지 크기</h3>
<p><code>next.config.js</code> 파일에 <code>images.imageSizes</code> 속성을 사용하여 이미지 너비 목록을 지정할 수 있습니다. 이 너비는 이미지 <a href="https://developer.mozilla.org/docs/Web/API/HTMLImageElement/srcset">srcset</a>s를 생성하기 위해 사용되는 크기의 전체 배열을 형성하기 위해 장치 크기의 배열과 결합됩니다. <a href="#/docs/pages/api-reference/components/image-legacy#device-sizes">↗ device sizes</a></p>
<p>두 개의 별도의 목록이 이미지 크기가 <a href="#/docs/pages/api-reference/components/image-legacy#sizes">sizes</a> prop을 제공하는 이미지에만 사용됩니다. 이는 이미지가 화면의 전체 너비보다 적습니다. 따라서, imageSizes의 <code>sizes</code>은 deviceSizes에서 가장 작은 크기보다 작아야한다.</p>
<p>구성이 제공되지 않으면 아래 기본값은 사용됩니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
  },
}</code></pre>
<h3 id="acceptable-formats">Acceptable 형식</h3>
<p>기본 이미지 최적화 API는 자동적으로 가장 출력 형식을 결정하기 위해 요청의 <code>Accept</code> 헤더를 통해 브라우저의 지원 이미지 포맷을 감지합니다. <a href="#/docs/pages/api-reference/components/image-legacy#loader-configuration">↗ Image Optimization API</a></p>
<p><code>Accept</code> 헤더가 구성된 형식 중 하나 이상 일치하면, 배열의 첫 번째 일치가 사용됩니다. 따라서, 배열 순서는 사정합니다. 만약 일치가 없다면 (또는 소스 이미지는 애니메이션), 이미지 최적화 API는 원본 이미지의 형식으로 삭제됩니다. <a href="#/docs/pages/api-reference/components/image-legacy#animated-images">↗ animated</a></p>
<p>구성이 제공되지 않으면 아래 기본값은 사용됩니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    formats: ['image/webp'],
  },
}</code></pre>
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
<li>AVIF는 일반적으로 인코딩에 50 % 이상 걸리지 만 WebP와 비교하여 20 %의 작은 압축을합니다. 이것은 이미지가 요청된 첫 번째 시간임을 의미합니다. 일반적으로 느리게되고 캐시 된 후속 요청이 빠릅니다.</li>
<li>여러 형식을 사용할 때 Next.js는 각 형식을 별도로 캐시합니다. 이 수단은 단일 포맷을 사용하여 비교된 저장 요구 사항을 증가, 이미지의 AVIF 및 WebP 버전은 다른 브라우저 지원에 저장됩니다.</li>
<li>Proxy/CDN 를 다음의 앞에 Proxy/CDN 를 가지고 있다면, <code>Accept</code> 헤더를 전달하기 위해 프록시를 구성해야 합니다.</li>
</ul>
</blockquote>
<h2 id="caching-behavior">Caching Behavior</h2>
<p>다음은 기본 <a href="#/docs/pages/api-reference/components/image-legacy#loader">로더</a>에 대한 캐싱 알고리즘을 설명합니다. 다른 모든 로더의 경우 클라우드 공급자의 문서를 참조하시기 바랍니다.</p>
<p>이미지는 <code>&lt;distDir&gt;/cache/images</code> 디렉터리에 요청 및 저장시 동적으로 최적화됩니다. 최적화된 이미지 파일은 만료까지 후속 요청에 대해 제공될 것입니다. 요청이 캐시된 것으로 만들어진 경우, 만료된 파일이 즉시 stale을 제공합니다. 그런 다음 이미지는 배경 (일부 유효성)에서 다시 최적화되어 새로운 만료 날짜로 캐시에 저장됩니다.</p>
<p>이미지의 캐시 상태는 <code>x-nextjs-cache</code> (<code>x-vercel-cache</code> Vercel에 배포 할 때) 응답 헤더의 값을 읽을 수 있습니다. 가능한 값은 다음과 같습니다.</p>
<ul>
<li><code>MISS</code> - 경로는 캐시에 있지 않습니다 (첫 번째 방문에 한 번에,)</li>
<li><code>STALE</code> - 경로는 캐시에 있지만 재검증 시간을 초과하여 배경에서 업데이트됩니다.</li>
<li><code>HIT</code> - 경로는 캐시에 있으며 재검증 시간을 초과하지 않았습니다.</li>
</ul>
<p>만료 (또는 오히려 최대 나이)는 <a href="#/docs/pages/api-reference/components/image-legacy#minimum-cache-ttl">minimumCacheTTL</a> 구성 또는 상류 이미지 <code>Cache-Control</code> 헤더에 의해 정의됩니다. <code>Cache-Control</code> 헤더의 <code>max-age</code> 값은 사용됩니다. <code>s-maxage</code>와 <code>max-age</code> 모두 발견되면 <code>s-maxage</code>가 선호됩니다. <code>max-age</code>는 또한 CDN 및 브라우저를 포함한 모든 다운스트림 클라이언트에 전달됩니다.</p>
<ul>
<li><a href="#/docs/pages/api-reference/components/image-legacy#minimum-cache-ttl">minimumCacheTTL</a>을 구성하여 최대 스트림 이미지가 <code>Cache-Control</code> 헤더를 포함하지 않거나 값이 매우 낮을 때 캐시 기간을 증가시킬 수 있습니다.</li>
<li><a href="#/docs/pages/api-reference/components/image-legacy#device-sizes">deviceSizes</a>과 <a href="#/docs/pages/api-reference/components/image-legacy#image-sizes">imageSizes</a>를 구성하여 가능한 생성된 이미지의 총 수를 줄일 수 있습니다.</li>
<li>단일 이미지 형식의 호의 여러 형식을 비활성화 할 수 있습니다. <a href="#/docs/pages/api-reference/components/image-legacy#acceptable-formats">↗ formats</a></li>
</ul>
<h3 id="minimum-cache-ttl">최소 캐시 TTL</h3>
<p>최적화된 이미지를 초에 실시간 (TTL)을 설정할 수 있습니다. 많은 경우, 파일 내용을 자동으로 해시하고 긴 <code>immutable</code> <code>Cache-Control</code> 헤더로 이미지를 캐시 할 수 있는 정적 이미지 가져 오기를 사용하는 것이 좋습니다. <a href="#/docs/pages/api-reference/components/image#src">↗ Static Image Import</a></p>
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
<p>이미지 당 캐싱 동작을 변경하려면 <a href="#/docs/pages/api-reference/config/next-config-js/headers">headers</a>을 구성하여 업스트림 이미지에 <code>Cache-Control</code> 헤더를 설정할 수 있습니다 (예 : <code>/some-asset.jpg</code>, <code>/_next/image</code> 자체가 아닙니다).</p>
<p>이 시간에 캐시를 잘못 유효하지 않은 메커니즘이 없습니다, 그래서 <code>minimumCacheTTL</code> 낮은 유지에 가장 좋은. 그렇지 않으면 <a href="#/docs/pages/api-reference/components/image-legacy#src">src</a> 버팀대를 수동으로 변경하거나 <code>&lt;distDir&gt;/cache/images</code>을 삭제할 필요가있을 수 있습니다.</p>
<h3 id="disable-static-imports">Disable Static Imports</h3>
<p>기본 동작을 통해 <code>import icon from './icon.png'</code>과 같은 정적 파일을 가져와 <code>src</code> 속성에 전달할 수 있습니다.</p>
<p>일부 경우에, 당신은 다른 플러그인과 충돌이 서로 다른 기능을 비활성화 할 수 있습니다.</p>
<p><code>next.config.js</code> 내부의 정적 이미지 가져 오기를 비활성화 할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    disableStaticImages: true,
  },
}</code></pre>
<h3 id="dangerously-allow-svg">SVG를 허용</h3>
<p>기본 <a href="#/docs/pages/api-reference/components/image-legacy#loader">로더</a>는 몇 가지 이유를 위해 SVG 이미지를 최적화하지 않습니다. 먼저 SVG는 벡터 형식의 의미로, 크기를 무손실로 바꿀 수 있습니다. 둘째, SVG는 HTML/CSS와 같은 기능을 가지고 있으며, 이는 적절한 콘텐츠 보안 정책 (CSP) 헤더없이 취약점으로 이어질 수 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/headers#content-security-policy">↗ Content Security Policy (CSP) headers</a></p>
<p>따라서 <a href="#/docs/pages/api-reference/components/image-legacy#src">src</a> prop이 SVG로 알려져있을 때 <a href="#/docs/pages/api-reference/components/image-legacy#unoptimized">unoptimized</a> prop을 사용하는 것이 좋습니다. <code>src</code>가 <code>".svg"</code>로 끝나는 경우 자동으로 발생합니다.</p>
<p>그러나 기본 이미지 최적화 API를 사용하여 SVG 이미지를 제공해야하는 경우 <code>next.config.js</code> 내부 <code>dangerouslyAllowSVG</code>을 설정할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy:
      "default-src 'self'; script-src 'none'; frame-src 'none'; sandbox;",
  },
}</code></pre>
<p>또한, <code>contentDispositionType</code>을 설치하여 브라우저를 강제로 하여 이미지도 <code>contentSecurityPolicy</code>를 다운로드하여 실행중인 이미지에 내장된 스크립트를 방지하기 위해 강력하게 권장됩니다.</p>
<h3 id="contentdispositiontype"><code>contentDispositionType</code></h3>
<p>기본 <a href="#/docs/pages/api-reference/components/image-legacy#loader">로더</a>는 API가 임의의의 원격 이미지를 제공 할 수 있기 때문에 추가 보호 <code>attachment</code>에 <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Disposition#as_a_response_header_for_the_main_body">Content-Disposition</a> 헤더를 설정합니다.</p>
<p>기본 값은 브라우저를 강제하는 <code>attachment</code>이며, 직접 방문할 때 이미지를 다운로드합니다. <a href="#/docs/pages/api-reference/components/image-legacy#dangerously-allow-svg">dangerouslyAllowSVG</a>가 true일 때 특히 중요합니다.</p>
<p><code>inline</code>을 선택적으로 구성할 수 있습니다. 브라우저를 사용하여 이미지를 직접 방문할 때 이미지를 렌더링할 수 있습니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    contentDispositionType: 'inline',
  },
}</code></pre>
<h3 id="animated-images">Animated Images _ 재미 있는 산</h3>
<p>기본 <a href="#/docs/pages/api-reference/components/image-legacy#loader">로더</a>는 자동으로 애니메이션 이미지에 대한 이미지 최적화를 우회하고 이미지의 역할을합니다.</p>
<p>애니메이션 파일에 대한 자동 감지는 최고의 노력이며 GIF, APNG 및 WebP를 지원합니다. 주어진 애니메이션 이미지에 대해 명시적으로 우회 이미지 최적화를 원한다면, 최적화 된 광고를 사용하십시오. <a href="#/docs/pages/api-reference/components/image-legacy#unoptimized">↗ unoptimized</a></p>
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
<td><code>next/legacy/image</code>이 전개되고 Next.js의 미래 버전에서 제거됩니다. 대신 <code>next/image</code>를 사용하십시오.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>next/image</code>는 <code>next/legacy/image</code>로 이름을 변경</td>
</tr>
</tbody></table>
`,
  en: `<blockquote>
<p>This is a legacy API and no longer recommended. It’s still supported for backward compatibility.</p>
</blockquote>
<p>Starting with Next.js 13, the <code>next/image</code> component was rewritten to improve both the performance and developer experience. In order to provide a backwards compatible upgrade solution, the old <code>next/image</code> was renamed to <code>next/legacy/image</code>.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p><code>next/legacy/image</code> is deprecated and will be removed in a future version of Next.js. Please use <a href="#/docs/app/api-reference/components/image"><code>next/image</code></a> instead.</p>
</blockquote>
<h2 id="comparison">Comparison</h2>
<p>Compared to <code>next/legacy/image</code>, the new <code>next/image</code> component has the following changes:</p>
<ul>
<li>Removes <code>&lt;span&gt;</code> wrapper around <code>&lt;img&gt;</code> in favor of <a href="https://caniuse.com/mdn-html_elements_img_aspect_ratio_computed_from_attributes">native computed aspect ratio</a></li>
<li>Adds support for canonical <code>style</code> prop<ul>
<li>Removes <code>layout</code> prop in favor of <code>style</code> or <code>className</code></li>
<li>Removes <code>objectFit</code> prop in favor of <code>style</code> or <code>className</code></li>
<li>Removes <code>objectPosition</code> prop in favor of <code>style</code> or <code>className</code></li>
</ul>
</li>
<li>Removes <code>IntersectionObserver</code> implementation in favor of <a href="https://caniuse.com/loading-lazy-attr">native lazy loading</a><ul>
<li>Removes <code>lazyBoundary</code> prop since there is no native equivalent</li>
<li>Removes <code>lazyRoot</code> prop since there is no native equivalent</li>
</ul>
</li>
<li>Removes <code>loader</code> config in favor of <a href="#/docs/pages/api-reference/components/image-legacy#loader"><code>loader</code></a> prop</li>
<li>Changed <code>alt</code> prop from optional to required</li>
<li>Changed <code>onLoadingComplete</code> callback to receive reference to <code>&lt;img&gt;</code> element</li>
</ul>
<h2 id="required-props">Required Props</h2>
<p>The <code>&lt;Image /&gt;</code> component requires the following properties.</p>
<h3 id="src">src</h3>
<p>Must be one of the following:</p>
<ul>
<li>A <a href="#/docs/pages/api-reference/components/image#src">statically imported</a> image file</li>
<li>A path string. This can be either an absolute external URL, or an internal path depending on the <a href="#/docs/pages/api-reference/components/image-legacy#loader">loader</a> prop or <a href="#/docs/pages/api-reference/components/image-legacy#loader-configuration">loader configuration</a>.</li>
</ul>
<p>When using the default <a href="#/docs/pages/api-reference/components/image-legacy#loader">loader</a>, also consider the following for source images:</p>
<ul>
<li>When src is an external URL, you must also configure <a href="#/docs/pages/api-reference/components/image-legacy#remote-patterns">remotePatterns</a></li>
<li>When src is <a href="#/docs/pages/api-reference/components/image-legacy#animated-images">animated</a> or not a known format (JPEG, PNG, WebP, AVIF, GIF) the image will be served as-is</li>
<li>When src is SVG format, it will be blocked unless <code>unoptimized</code> or <code>dangerouslyAllowSVG</code> is enabled</li>
</ul>
<h3 id="width">width</h3>
<p>The <code>width</code> property can represent either the <em>rendered</em> width or <em>original</em> width in pixels, depending on the <a href="#/docs/pages/api-reference/components/image-legacy#layout"><code>layout</code></a> and <a href="#/docs/pages/api-reference/components/image-legacy#sizes"><code>sizes</code></a> properties.</p>
<p>When using <code>layout="intrinsic"</code> or <code>layout="fixed"</code> the <code>width</code> property represents the <em>rendered</em> width in pixels, so it will affect how large the image appears.</p>
<p>When using <code>layout="responsive"</code>, <code>layout="fill"</code>, the <code>width</code> property represents the <em>original</em> width in pixels, so it will only affect the aspect ratio.</p>
<p>The <code>width</code> property is required, except for <a href="#/docs/pages/api-reference/components/image#src">statically imported images</a>, or those with <code>layout="fill"</code>.</p>
<h3 id="height">height</h3>
<p>The <code>height</code> property can represent either the <em>rendered</em> height or <em>original</em> height in pixels, depending on the <a href="#/docs/pages/api-reference/components/image-legacy#layout"><code>layout</code></a> and <a href="#/docs/pages/api-reference/components/image-legacy#sizes"><code>sizes</code></a> properties.</p>
<p>When using <code>layout="intrinsic"</code> or <code>layout="fixed"</code> the <code>height</code> property represents the <em>rendered</em> height in pixels, so it will affect how large the image appears.</p>
<p>When using <code>layout="responsive"</code>, <code>layout="fill"</code>, the <code>height</code> property represents the <em>original</em> height in pixels, so it will only affect the aspect ratio.</p>
<p>The <code>height</code> property is required, except for <a href="#/docs/pages/api-reference/components/image#src">statically imported images</a>, or those with <code>layout="fill"</code>.</p>
<h2 id="optional-props">Optional Props</h2>
<p>The <code>&lt;Image /&gt;</code> component accepts a number of additional properties beyond those which are required. This section describes the most commonly-used properties of the Image component. Find details about more rarely-used properties in the <a href="#/docs/pages/api-reference/components/image-legacy#advanced-props">Advanced Props</a> section.</p>
<h3 id="layout">layout</h3>
<p>The layout behavior of the image as the viewport changes size.</p>
<table>
<thead>
<tr>
<th><code>layout</code></th>
<th>Behavior</th>
<th><code>srcSet</code></th>
<th><code>sizes</code></th>
<th>Has wrapper and sizer</th>
</tr>
</thead>
<tbody><tr>
<td><code>intrinsic</code> (default)</td>
<td>Scale <em>down</em> to fit width of container, up to image size</td>
<td><code>1x</code>, <code>2x</code> (based on <a href="#/docs/pages/api-reference/components/image-legacy#image-sizes">imageSizes</a>)</td>
<td>N/A</td>
<td>yes</td>
</tr>
<tr>
<td><code>fixed</code></td>
<td>Sized to <code>width</code> and <code>height</code> exactly</td>
<td><code>1x</code>, <code>2x</code> (based on <a href="#/docs/pages/api-reference/components/image-legacy#image-sizes">imageSizes</a>)</td>
<td>N/A</td>
<td>yes</td>
</tr>
<tr>
<td><code>responsive</code></td>
<td>Scale to fit width of container</td>
<td><code>640w</code>, <code>750w</code>, ... <code>2048w</code>, <code>3840w</code> (based on <a href="#/docs/pages/api-reference/components/image-legacy#image-sizes">imageSizes</a> and <a href="#/docs/pages/api-reference/components/image-legacy#device-sizes">deviceSizes</a>)</td>
<td><code>100vw</code></td>
<td>yes</td>
</tr>
<tr>
<td><code>fill</code></td>
<td>Grow in both X and Y axes to fill container</td>
<td><code>640w</code>, <code>750w</code>, ... <code>2048w</code>, <code>3840w</code> (based on <a href="#/docs/pages/api-reference/components/image-legacy#image-sizes">imageSizes</a> and <a href="#/docs/pages/api-reference/components/image-legacy#device-sizes">deviceSizes</a>)</td>
<td><code>100vw</code></td>
<td>yes</td>
</tr>
</tbody></table>
<ul>
<li><a href="https://image-legacy-component.nextjs.gallery/layout-intrinsic">Demo the <code>intrinsic</code> layout (default)</a><ul>
<li>When <code>intrinsic</code>, the image will scale the dimensions down for smaller viewports, but maintain the original dimensions for larger viewports.</li>
</ul>
</li>
<li><a href="https://image-legacy-component.nextjs.gallery/layout-fixed">Demo the <code>fixed</code> layout</a><ul>
<li>When <code>fixed</code>, the image dimensions will not change as the viewport changes (no responsiveness) similar to the native <code>img</code> element.</li>
</ul>
</li>
<li><a href="https://image-legacy-component.nextjs.gallery/layout-responsive">Demo the <code>responsive</code> layout</a><ul>
<li>When <code>responsive</code>, the image will scale the dimensions down for smaller viewports and scale up for larger viewports.</li>
<li>Ensure the parent element uses <code>display: block</code> in their stylesheet.</li>
</ul>
</li>
<li><a href="https://image-legacy-component.nextjs.gallery/layout-fill">Demo the <code>fill</code> layout</a><ul>
<li>When <code>fill</code>, the image will stretch both width and height to the dimensions of the parent element, provided the parent element is relative.</li>
<li>This is usually paired with the <a href="#/docs/pages/api-reference/components/image-legacy#objectfit"><code>objectFit</code></a> property.</li>
<li>Ensure the parent element has <code>position: relative</code> in their stylesheet.</li>
</ul>
</li>
<li><a href="https://image-legacy-component.nextjs.gallery/background">Demo background image</a></li>
</ul>
<h3 id="loader">loader</h3>
<p>A custom function used to resolve URLs. Setting the loader as a prop on the Image component overrides the default loader defined in the <a href="#/docs/pages/api-reference/components/image-legacy#loader-configuration"><code>images</code> section of <code>next.config.js</code></a>.</p>
<p>A <code>loader</code> is a function returning a URL string for the image, given the following parameters:</p>
<ul>
<li><a href="#/docs/pages/api-reference/components/image-legacy#src"><code>src</code></a></li>
<li><a href="#/docs/pages/api-reference/components/image-legacy#width"><code>width</code></a></li>
<li><a href="#/docs/pages/api-reference/components/image-legacy#quality"><code>quality</code></a></li>
</ul>
<p>Here is an example of using a custom loader:</p>
<pre data-lang="js"><code>import Image from 'next/legacy/image'

const myLoader = ({ src, width, quality }) =&gt; {
  return \`https://example.com/\${src}?w=\${width}&amp;q=\${quality || 75}\`
}

const MyImage = (props) =&gt; {
  return (
    &lt;Image
      loader={myLoader}
      src="me.png"
      alt="Picture of the author"
      width={500}
      height={500}
    /&gt;
  )
}</code></pre>
<h3 id="sizes">sizes</h3>
<p>A string that provides information about how wide the image will be at different breakpoints. The value of <code>sizes</code> will greatly affect performance for images using <code>layout="responsive"</code> or <code>layout="fill"</code>. It will be ignored for images using <code>layout="intrinsic"</code> or <code>layout="fixed"</code>.</p>
<p>The <code>sizes</code> property serves two important purposes related to image performance:</p>
<p>First, the value of <code>sizes</code> is used by the browser to determine which size of the image to download, from <code>next/legacy/image</code>'s automatically-generated source set. When the browser chooses, it does not yet know the size of the image on the page, so it selects an image that is the same size or larger than the viewport. The <code>sizes</code> property allows you to tell the browser that the image will actually be smaller than full screen. If you don't specify a <code>sizes</code> value, a default value of <code>100vw</code> (full screen width) is used.</p>
<p>Second, the <code>sizes</code> value is parsed and used to trim the values in the automatically-created source set. If the <code>sizes</code> property includes sizes such as <code>50vw</code>, which represent a percentage of the viewport width, then the source set is trimmed to not include any values which are too small to ever be necessary.</p>
<p>For example, if you know your styling will cause an image to be full-width on mobile devices, in a 2-column layout on tablets, and a 3-column layout on desktop displays, you should include a sizes property such as the following:</p>
<pre data-lang="js"><code>import Image from 'next/legacy/image'
const Example = () =&gt; (
  &lt;div className="grid-element"&gt;
    &lt;Image
      src="/example.png"
      layout="fill"
      sizes="(max-width: 768px) 100vw,
              (max-width: 1200px) 50vw,
              33vw"
    /&gt;
  &lt;/div&gt;
)</code></pre>
<p>This example <code>sizes</code> could have a dramatic effect on performance metrics. Without the <code>33vw</code> sizes, the image selected from the server would be 3 times as wide as it needs to be. Because file size is proportional to the square of the width, without <code>sizes</code> the user would download an image that's 9 times larger than necessary.</p>
<p>Learn more about <code>srcset</code> and <code>sizes</code>:</p>
<ul>
<li><a href="https://web.dev/learn/design/responsive-images/#sizes">web.dev</a></li>
<li><a href="https://developer.mozilla.org/docs/Web/HTML/Element/img#attr-sizes">mdn</a></li>
</ul>
<h3 id="quality">quality</h3>
<p>The quality of the optimized image, an integer between <code>1</code> and <code>100</code> where <code>100</code> is the best quality. Defaults to <code>75</code>.</p>
<h3 id="priority">priority</h3>
<p>When true, the image will be considered high priority and
<a href="https://web.dev/preload-responsive-images/">preload</a>. Lazy loading is automatically disabled for images using <code>priority</code>.</p>
<p>You should use the <code>priority</code> property on any image detected as the <a href="https://nextjs.org/learn/seo/web-performance/lcp">Largest Contentful Paint (LCP)</a> element. It may be appropriate to have multiple priority images, as different images may be the LCP element for different viewport sizes.</p>
<p>Should only be used when the image is visible above the fold. Defaults to <code>false</code>.</p>
<h3 id="placeholder">placeholder</h3>
<p>A placeholder to use while the image is loading. Possible values are <code>blur</code> or <code>empty</code>. Defaults to <code>empty</code>.</p>
<p>When <code>blur</code>, the <a href="#/docs/pages/api-reference/components/image-legacy#blurdataurl"><code>blurDataURL</code></a> property will be used as the placeholder. If <code>src</code> is an object from a <a href="#/docs/pages/api-reference/components/image#src">static import</a> and the imported image is <code>.jpg</code>, <code>.png</code>, <code>.webp</code>, or <code>.avif</code>, then <code>blurDataURL</code> will be automatically populated.</p>
<p>For dynamic images, you must provide the <a href="#/docs/pages/api-reference/components/image-legacy#blurdataurl"><code>blurDataURL</code></a> property. Solutions such as <a href="https://github.com/joe-bell/plaiceholder">Plaiceholder</a> can help with <code>base64</code> generation.</p>
<p>When <code>empty</code>, there will be no placeholder while the image is loading, only empty space.</p>
<p>Try it out:</p>
<ul>
<li><a href="https://image-legacy-component.nextjs.gallery/placeholder">Demo the <code>blur</code> placeholder</a></li>
<li><a href="https://image-legacy-component.nextjs.gallery/shimmer">Demo the shimmer effect with <code>blurDataURL</code> prop</a></li>
<li><a href="https://image-legacy-component.nextjs.gallery/color">Demo the color effect with <code>blurDataURL</code> prop</a></li>
</ul>
<h2 id="advanced-props">Advanced Props</h2>
<p>In some cases, you may need more advanced usage. The <code>&lt;Image /&gt;</code> component optionally accepts the following advanced properties.</p>
<h3 id="style">style</h3>
<p>Allows <a href="https://developer.mozilla.org/docs/Web/HTML/Element/style">passing CSS styles</a> to the underlying image element.</p>
<p>Note that all <code>layout</code> modes apply their own styles to the image element, and these automatic styles take precedence over the <code>style</code> prop.</p>
<p>Also keep in mind that the required <code>width</code> and <code>height</code> props can interact with your styling. If you use styling to modify an image's <code>width</code>, you must set the <code>height="auto"</code> style as well, or your image will be distorted.</p>
<h3 id="objectfit">objectFit</h3>
<p>Defines how the image will fit into its parent container when using <code>layout="fill"</code>.</p>
<p>This value is passed to the <a href="https://developer.mozilla.org/docs/Web/CSS/object-fit">object-fit CSS property</a> for the <code>src</code> image.</p>
<h3 id="objectposition">objectPosition</h3>
<p>Defines how the image is positioned within its parent element when using <code>layout="fill"</code>.</p>
<p>This value is passed to the <a href="https://developer.mozilla.org/docs/Web/CSS/object-position">object-position CSS property</a> applied to the image.</p>
<h3 id="onloadingcomplete">onLoadingComplete</h3>
<p>A callback function that is invoked once the image is completely loaded and the <a href="#/docs/pages/api-reference/components/image-legacy#placeholder">placeholder</a> has been removed.</p>
<p>The <code>onLoadingComplete</code> function accepts one parameter, an object with the following properties:</p>
<ul>
<li><a href="https://developer.mozilla.org/docs/Web/API/HTMLImageElement/naturalWidth"><code>naturalWidth</code></a></li>
<li><a href="https://developer.mozilla.org/docs/Web/API/HTMLImageElement/naturalHeight"><code>naturalHeight</code></a></li>
</ul>
<h3 id="loading">loading</h3>
<p>The loading behavior of the image. Defaults to <code>lazy</code>.</p>
<p>When <code>lazy</code>, defer loading the image until it reaches a calculated distance from
the viewport.</p>
<p>When <code>eager</code>, load the image immediately.</p>
<p><a href="https://developer.mozilla.org/docs/Web/HTML/Element/img#attr-loading">Learn more</a></p>
<h3 id="blurdataurl">blurDataURL</h3>
<p>A <a href="https://developer.mozilla.org/docs/Web/HTTP/Basics_of_HTTP/Data_URIs">Data URL</a> to
be used as a placeholder image before the <code>src</code> image successfully loads. Only takes effect when combined
with <a href="#/docs/pages/api-reference/components/image-legacy#placeholder"><code>placeholder="blur"</code></a>.</p>
<p>Must be a base64-encoded image. It will be enlarged and blurred, so a very small image (10px or
less) is recommended. Including larger images as placeholders may harm your application performance.</p>
<p>Try it out:</p>
<ul>
<li><a href="https://image-legacy-component.nextjs.gallery/placeholder">Demo the default <code>blurDataURL</code> prop</a></li>
<li><a href="https://image-legacy-component.nextjs.gallery/shimmer">Demo the shimmer effect with <code>blurDataURL</code> prop</a></li>
<li><a href="https://image-legacy-component.nextjs.gallery/color">Demo the color effect with <code>blurDataURL</code> prop</a></li>
</ul>
<p>You can also <a href="https://png-pixel.com">generate a solid color Data URL</a> to match the image.</p>
<h3 id="lazyboundary">lazyBoundary</h3>
<p>A string (with similar syntax to the margin property) that acts as the bounding box used to detect the intersection of the viewport with the image and trigger lazy <a href="#/docs/pages/api-reference/components/image-legacy#loading">loading</a>. Defaults to <code>"200px"</code>.</p>
<p>If the image is nested in a scrollable parent element other than the root document, you will also need to assign the <a href="#/docs/pages/api-reference/components/image-legacy#lazyroot">lazyRoot</a> prop.</p>
<p><a href="https://developer.mozilla.org/docs/Web/API/IntersectionObserver/rootMargin">Learn more</a></p>
<h3 id="lazyroot">lazyRoot</h3>
<p>A React <a href="https://react.dev/learn/referencing-values-with-refs">Ref</a> pointing to the scrollable parent element. Defaults to <code>null</code> (the document viewport).</p>
<p>The Ref must point to a DOM element or a React component that <a href="https://react.dev/reference/react/forwardRef">forwards the Ref</a> to the underlying DOM element.</p>
<p><strong>Example pointing to a DOM element</strong></p>
<pre data-lang="jsx"><code>import Image from 'next/legacy/image'
import React from 'react'

const Example = () =&gt; {
  const lazyRoot = React.useRef(null)

  return (
    &lt;div ref={lazyRoot} style={{ overflowX: 'scroll', width: '500px' }}&gt;
      &lt;Image lazyRoot={lazyRoot} src="/one.jpg" width="500" height="500" /&gt;
      &lt;Image lazyRoot={lazyRoot} src="/two.jpg" width="500" height="500" /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>Example pointing to a React component</strong></p>
<pre data-lang="jsx"><code>import Image from 'next/legacy/image'
import React from 'react'

const Container = React.forwardRef((props, ref) =&gt; {
  return (
    &lt;div ref={ref} style={{ overflowX: 'scroll', width: '500px' }}&gt;
      {props.children}
    &lt;/div&gt;
  )
})

const Example = () =&gt; {
  const lazyRoot = React.useRef(null)

  return (
    &lt;Container ref={lazyRoot}&gt;
      &lt;Image lazyRoot={lazyRoot} src="/one.jpg" width="500" height="500" /&gt;
      &lt;Image lazyRoot={lazyRoot} src="/two.jpg" width="500" height="500" /&gt;
    &lt;/Container&gt;
  )
}</code></pre>
<p><a href="https://developer.mozilla.org/docs/Web/API/IntersectionObserver/root">Learn more</a></p>
<h3 id="unoptimized">unoptimized</h3>
<p>When true, the source image will be served as-is from the <code>src</code> instead of changing quality, size, or format. Defaults to <code>false</code>.</p>
<p>This is useful for images that do not benefit from optimization such as small images (less than 1KB), vector images (SVG), or animated images (GIF).</p>
<pre data-lang="js"><code>import Image from 'next/image'

const UnoptimizedImage = (props) =&gt; {
  return &lt;Image {...props} unoptimized /&gt;
}</code></pre>
<p>Since Next.js 12.3.0, this prop can be assigned to all images by updating <code>next.config.js</code> with the following configuration:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    unoptimized: true,
  },
}</code></pre>
<h2 id="other-props">Other Props</h2>
<p>Other properties on the <code>&lt;Image /&gt;</code> component will be passed to the underlying
<code>img</code> element with the exception of the following:</p>
<ul>
<li><code>srcSet</code>. Use
<a href="#/docs/pages/api-reference/components/image-legacy#device-sizes">Device Sizes</a>
instead.</li>
<li><code>ref</code>. Use <a href="#/docs/pages/api-reference/components/image-legacy#onloadingcomplete"><code>onLoadingComplete</code></a> instead.</li>
<li><code>decoding</code>. It is always <code>"async"</code>.</li>
</ul>
<h2 id="configuration-options">Configuration Options</h2>
<h3 id="remote-patterns">Remote Patterns</h3>
<p>To protect your application from malicious users, configuration is required in order to use external images. This ensures that only external images from your account can be served from the Next.js Image Optimization API. These external images can be configured with the <code>remotePatterns</code> property in your <code>next.config.js</code> file, as shown below:</p>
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
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The example above will ensure the <code>src</code> property of <code>next/legacy/image</code> must start with <code>https://example.com/account123/</code> and must not have a query string. Any other protocol, hostname, port, or unmatched path will respond with 400 Bad Request.</p>
</blockquote>
<p>Below is an example of the <code>remotePatterns</code> property in the <code>next.config.js</code> file using a wildcard pattern in the <code>hostname</code>:</p>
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
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The example above will ensure the <code>src</code> property of <code>next/legacy/image</code> must start with <code>https://img1.example.com</code> or <code>https://me.avatar.example.com</code> or any number of subdomains. It cannot have a port or query string. Any other protocol or unmatched hostname will respond with 400 Bad Request.</p>
</blockquote>
<p>Wildcard patterns can be used for both <code>pathname</code> and <code>hostname</code> and have the following syntax:</p>
<ul>
<li><code>*</code> match a single path segment or subdomain</li>
<li><code>**</code> match any number of path segments at the end or subdomains at the beginning</li>
</ul>
<p>The <code>**</code> syntax does not work in the middle of the pattern.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When omitting <code>protocol</code>, <code>port</code>, <code>pathname</code>, or <code>search</code> then the wildcard <code>**</code> is implied. This is not recommended because it may allow malicious actors to optimize urls you did not intend.</p>
</blockquote>
<p>Below is an example of the <code>remotePatterns</code> property in the <code>next.config.js</code> file using <code>search</code>:</p>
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
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The example above will ensure the <code>src</code> property of <code>next/legacy/image</code> must start with <code>https://assets.example.com</code> and must have the exact query string <code>?v=1727111025337</code>. Any other protocol or query string will respond with 400 Bad Request.</p>
</blockquote>
<h3 id="domains">Domains</h3>
<blockquote>
<p><strong>Warning:</strong></p>
<p>Deprecated since Next.js 14 in favor of strict <a href="#/docs/pages/api-reference/components/image-legacy#remote-patterns"><code>remotePatterns</code></a> in order to protect your application from malicious users. Only use <code>domains</code> if you own all the content served from the domain.</p>
</blockquote>
<p>Similar to <a href="#/docs/pages/api-reference/components/image-legacy#remote-patterns"><code>remotePatterns</code></a>, the <code>domains</code> configuration can be used to provide a list of allowed hostnames for external images.</p>
<p>However, the <code>domains</code> configuration does not support wildcard pattern matching and it cannot restrict protocol, port, or pathname.</p>
<p>Below is an example of the <code>domains</code> property in the <code>next.config.js</code> file:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    domains: ['assets.acme.com'],
  },
}</code></pre>
<h3 id="loader-configuration">Loader Configuration</h3>
<p>If you want to use a cloud provider to optimize images instead of using the Next.js built-in Image Optimization API, you can configure the <code>loader</code> and <code>path</code> prefix in your <code>next.config.js</code> file. This allows you to use relative URLs for the Image <a href="#/docs/pages/api-reference/components/image-legacy#src"><code>src</code></a> and automatically generate the correct absolute URL for your provider.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    loader: 'imgix',
    path: 'https://example.com/myaccount/',
  },
}</code></pre>
<h4 id="customizing-the-built-in-image-path">Customizing the Built-in Image Path</h4>
<p>With the default loader, <code>path</code> sets the URL that <code>next/legacy/image</code> uses for optimized images. The default value for <code>path</code> is <code>/_next/image</code>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    path: '/my-prefix/_next/image',
  },
}</code></pre>
<p>With the example above, <code>next/legacy/image</code> renders <code>src</code> values such as <code>/my-prefix/_next/image?url=...&amp;w=...&amp;q=...</code>.</p>
<p><code>path</code> does not change where Next.js serves the built-in image optimization. The server always serves it at <code>/_next/image</code>, prefixed with <a href="#/docs/pages/api-reference/config/next-config-js/basePath"><code>basePath</code></a> if you set one. Next.js doesn't add <code>basePath</code> to a custom <code>path</code>. When you change <code>path</code>, something in front of Next.js, such as a reverse proxy or CDN, has to route requests for that path to <code>/_next/image</code> with the same query string, or to <code>&lt;basePath&gt;/_next/image</code> if you set <code>basePath</code>. Otherwise those requests return <code>404</code>.</p>
<p>With a <a href="#/docs/pages/api-reference/components/image-legacy#built-in-loaders">built-in loader</a> such as <code>imgix</code>, <code>cloudinary</code>, or <code>akamai</code>, <code>path</code> is the base URL of the provider instead, and it is required.</p>
<h3 id="built-in-loaders">Built-in Loaders</h3>
<p>The following Image Optimization cloud providers are included:</p>
<ul>
<li>Default: Works automatically with <code>next dev</code>, <code>next start</code>, or a custom server</li>
<li><a href="https://vercel.com">Vercel</a>: Works automatically when you deploy on Vercel, no configuration necessary. <a href="https://vercel.com/docs/image-optimization?utm_source=next-site&amp;utm_medium=docs&amp;utm_campaign=next-website">Learn more</a></li>
<li><a href="https://www.imgix.com">Imgix</a>: <code>loader: 'imgix'</code></li>
<li><a href="https://cloudinary.com">Cloudinary</a>: <code>loader: 'cloudinary'</code></li>
<li><a href="https://www.akamai.com">Akamai</a>: <code>loader: 'akamai'</code></li>
<li>Custom: <code>loader: 'custom'</code> use a custom cloud provider by implementing the <a href="#/docs/pages/api-reference/components/image-legacy#loader"><code>loader</code></a> prop on the <code>next/legacy/image</code> component</li>
</ul>
<p>If you need a different provider, you can use the <a href="#/docs/pages/api-reference/components/image-legacy#loader"><code>loader</code></a> prop with <code>next/legacy/image</code>.</p>
<blockquote>
<p>Images cannot be optimized at build time using <a href="#/docs/pages/guides/static-exports"><code>output: 'export'</code></a>, only on-demand. To use <code>next/legacy/image</code> with <code>output: 'export'</code>, you will need to use a different loader than the default. <a href="https://github.com/vercel/next.js/discussions/19065">Read more in the discussion.</a></p>
</blockquote>
<h2 id="advanced">Advanced</h2>
<p>The following configuration is for advanced use cases and is usually not necessary. If you choose to configure the properties below, you will override any changes to the Next.js defaults in future updates.</p>
<h3 id="device-sizes">Device Sizes</h3>
<p>If you know the expected device widths of your users, you can specify a list of device width breakpoints using the <code>deviceSizes</code> property in <code>next.config.js</code>. These widths are used when the <code>next/legacy/image</code> component uses <code>layout="responsive"</code> or <code>layout="fill"</code> to ensure the correct image is served for user's device.</p>
<p>If no configuration is provided, the default below is used.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
}</code></pre>
<h3 id="image-sizes">Image Sizes</h3>
<p>You can specify a list of image widths using the <code>images.imageSizes</code> property in your <code>next.config.js</code> file. These widths are concatenated with the array of <a href="#/docs/pages/api-reference/components/image-legacy#device-sizes">device sizes</a> to form the full array of sizes used to generate image <a href="https://developer.mozilla.org/docs/Web/API/HTMLImageElement/srcset">srcset</a>s.</p>
<p>The reason there are two separate lists is that imageSizes is only used for images which provide a <a href="#/docs/pages/api-reference/components/image-legacy#sizes"><code>sizes</code></a> prop, which indicates that the image is less than the full width of the screen. <strong>Therefore, the sizes in imageSizes should all be smaller than the smallest size in deviceSizes.</strong></p>
<p>If no configuration is provided, the default below is used.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
  },
}</code></pre>
<h3 id="acceptable-formats">Acceptable Formats</h3>
<p>The default <a href="#/docs/pages/api-reference/components/image-legacy#loader-configuration">Image Optimization API</a> will automatically detect the browser's supported image formats via the request's <code>Accept</code> header in order to determine the best output format.</p>
<p>If the <code>Accept</code> header matches more than one of the configured formats, the first match in the array is used. Therefore, the array order matters. If there is no match (or the source image is <a href="#/docs/pages/api-reference/components/image-legacy#animated-images">animated</a>), the Image Optimization API will fallback to the original image's format.</p>
<p>If no configuration is provided, the default below is used.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    formats: ['image/webp'],
  },
}</code></pre>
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
<li>AVIF generally takes 50% longer to encode but it compresses 20% smaller compared to WebP. This means that the first time an image is requested, it will typically be slower and then subsequent requests that are cached will be faster.</li>
<li>When using multiple formats, Next.js will cache each format separately. This means increased storage requirements compared to using a single format, as both AVIF and WebP versions of images will be stored for different browser support.</li>
<li>If you self-host with a Proxy/CDN in front of Next.js, you must configure the Proxy to forward the <code>Accept</code> header.</li>
</ul>
</blockquote>
<h2 id="caching-behavior">Caching Behavior</h2>
<p>The following describes the caching algorithm for the default <a href="#/docs/pages/api-reference/components/image-legacy#loader">loader</a>. For all other loaders, please refer to your cloud provider's documentation.</p>
<p>Images are optimized dynamically upon request and stored in the <code>&lt;distDir&gt;/cache/images</code> directory. The optimized image file will be served for subsequent requests until the expiration is reached. When a request is made that matches a cached but expired file, the expired image is served stale immediately. Then the image is optimized again in the background (also called revalidation) and saved to the cache with the new expiration date.</p>
<p>The cache status of an image can be determined by reading the value of the <code>x-nextjs-cache</code> (<code>x-vercel-cache</code> when deployed on Vercel) response header. The possible values are the following:</p>
<ul>
<li><code>MISS</code> - the path is not in the cache (occurs at most once, on the first visit)</li>
<li><code>STALE</code> - the path is in the cache but exceeded the revalidate time so it will be updated in the background</li>
<li><code>HIT</code> - the path is in the cache and has not exceeded the revalidate time</li>
</ul>
<p>The expiration (or rather Max Age) is defined by either the <a href="#/docs/pages/api-reference/components/image-legacy#minimum-cache-ttl"><code>minimumCacheTTL</code></a> configuration or the upstream image <code>Cache-Control</code> header, whichever is larger. Specifically, the <code>max-age</code> value of the <code>Cache-Control</code> header is used. If both <code>s-maxage</code> and <code>max-age</code> are found, then <code>s-maxage</code> is preferred. The <code>max-age</code> is also passed-through to any downstream clients including CDNs and browsers.</p>
<ul>
<li>You can configure <a href="#/docs/pages/api-reference/components/image-legacy#minimum-cache-ttl"><code>minimumCacheTTL</code></a> to increase the cache duration when the upstream image does not include <code>Cache-Control</code> header or the value is very low.</li>
<li>You can configure <a href="#/docs/pages/api-reference/components/image-legacy#device-sizes"><code>deviceSizes</code></a> and <a href="#/docs/pages/api-reference/components/image-legacy#image-sizes"><code>imageSizes</code></a> to reduce the total number of possible generated images.</li>
<li>You can configure <a href="#/docs/pages/api-reference/components/image-legacy#acceptable-formats">formats</a> to disable multiple formats in favor of a single image format.</li>
</ul>
<h3 id="minimum-cache-ttl">Minimum Cache TTL</h3>
<p>You can configure the Time to Live (TTL) in seconds for cached optimized images. In many cases, it's better to use a <a href="#/docs/pages/api-reference/components/image#src">Static Image Import</a> which will automatically hash the file contents and cache the image with a long-lived <code>immutable</code> <code>Cache-Control</code> header.</p>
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
<p>If you need to change the caching behavior per image, you can configure <a href="#/docs/pages/api-reference/config/next-config-js/headers"><code>headers</code></a> to set the <code>Cache-Control</code> header on the upstream image (e.g. <code>/some-asset.jpg</code>, not <code>/_next/image</code> itself).</p>
<p>There is no mechanism to invalidate the cache at this time, so its best to keep <code>minimumCacheTTL</code> low. Otherwise you may need to manually change the <a href="#/docs/pages/api-reference/components/image-legacy#src"><code>src</code></a> prop or delete <code>&lt;distDir&gt;/cache/images</code>.</p>
<h3 id="disable-static-imports">Disable Static Imports</h3>
<p>The default behavior allows you to import static files such as <code>import icon from './icon.png'</code> and then pass that to the <code>src</code> property.</p>
<p>In some cases, you may wish to disable this feature if it conflicts with other plugins that expect the import to behave differently.</p>
<p>You can disable static image imports inside your <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    disableStaticImages: true,
  },
}</code></pre>
<h3 id="dangerously-allow-svg">Dangerously Allow SVG</h3>
<p>The default <a href="#/docs/pages/api-reference/components/image-legacy#loader">loader</a> does not optimize SVG images for a few reasons. First, SVG is a vector format meaning it can be resized losslessly. Second, SVG has many of the same features as HTML/CSS, which can lead to vulnerabilities without proper <a href="#/docs/app/api-reference/config/next-config-js/headers#content-security-policy">Content Security Policy (CSP) headers</a>.</p>
<p>Therefore, we recommended using the <a href="#/docs/pages/api-reference/components/image-legacy#unoptimized"><code>unoptimized</code></a> prop when the <a href="#/docs/pages/api-reference/components/image-legacy#src"><code>src</code></a> prop is known to be SVG. This happens automatically when <code>src</code> ends with <code>".svg"</code>.</p>
<p>However, if you need to serve SVG images with the default Image Optimization API, you can set <code>dangerouslyAllowSVG</code> inside your <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy:
      "default-src 'self'; script-src 'none'; frame-src 'none'; sandbox;",
  },
}</code></pre>
<p>In addition, it is strongly recommended to also set <code>contentDispositionType</code> to force the browser to download the image, as well as <code>contentSecurityPolicy</code> to prevent scripts embedded in the image from executing.</p>
<h3 id="contentdispositiontype"><code>contentDispositionType</code></h3>
<p>The default <a href="#/docs/pages/api-reference/components/image-legacy#loader">loader</a> sets the <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Disposition#as_a_response_header_for_the_main_body"><code>Content-Disposition</code></a> header to <code>attachment</code> for added protection since the API can serve arbitrary remote images.</p>
<p>The default value is <code>attachment</code> which forces the browser to download the image when visiting directly. This is particularly important when <a href="#/docs/pages/api-reference/components/image-legacy#dangerously-allow-svg"><code>dangerouslyAllowSVG</code></a> is true.</p>
<p>You can optionally configure <code>inline</code> to allow the browser to render the image when visiting directly, without downloading it.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  images: {
    contentDispositionType: 'inline',
  },
}</code></pre>
<h3 id="animated-images">Animated Images</h3>
<p>The default <a href="#/docs/pages/api-reference/components/image-legacy#loader">loader</a> will automatically bypass Image Optimization for animated images and serve the image as-is.</p>
<p>Auto-detection for animated files is best-effort and supports GIF, APNG, and WebP. If you want to explicitly bypass Image Optimization for a given animated image, use the <a href="#/docs/pages/api-reference/components/image-legacy#unoptimized">unoptimized</a> prop.</p>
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
<td><code>next/legacy/image</code> deprecated and will be removed in a future version of Next.js. Please use <code>next/image</code> instead.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>next/image</code> renamed to <code>next/legacy/image</code></td>
</tr>
</tbody></table>
`
})
