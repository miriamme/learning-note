registerDocument("/docs/app/guides/view-transitions", {
  ko: `<p>웹 앱에서 경로 변경은 한 번에 전체 페이지를 대체합니다. 요소의 한 세트가 사라지며, 다른 것이 나타나지 않습니다. 사용자는 다른 페이지에 세부 사항에 맞게 사진 엄지나일을 선택합니다. 그들은 같은 이미지이지만 화면에 아무것도는 그 통신합니다.</p>
<p>이 전환이 일반적으로 마운트 / 언마운트 수명주기를 관리하는 복잡한 애니메이션 라이브러리에 의존하는 애플리케이션은 경로의 전체 요소 위치를 추적하고, 수동 타이밍을 조정하고, 요소 입력, 출구 및 국가 간의 이동을 유도합니다.</p>
<p>React의 <code>&lt;ViewTransition&gt;</code> 컴포넌트는 이 선언적으로 처리하기 위해 브라우저의 <a href="https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API">View Transitions API</a>와 통합됩니다. 이 요소는 지속되어야 하며, 이전과 새로운 위치 사이에 브라우저가 영향을 미칩니다.</p>
<p>이 가이드는 가장 일반적인 사례를 커버하는 4 가지 패턴을 통해 걸어갑니다. 공유 요소, animating 로드 상태, 방향 탐색 추가, 동일한 경로 내에서 교차 컨텐츠.</p>
<h2 id="add-view-transitions-with-an-agent">에이전트와 함께 보기 전환</h2>
<p><a href="https://skills.sh/vercel-labs/agent-skills/vercel-react-view-transitions">vercel-react-view-transitions</a> 기술은 코딩 에이전트를 이 가이드의 패턴을 가르치고, CSS 레시피와 기존 앱에 적용하는 문제 해결을 돕습니다.</p>
<p>기술을 설치</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel-labs/agent-skills --skill vercel-react-view-transitions</code></pre>
<p>그런 다음 같은 것을 가진 대리인을 프롬프트하십시오:</p>
<p>vercel-react-view-transitions 기술을 사용하여이 앱으로 전환을 추가하십시오.</p>
<p>또는 특정 전환을 위해 신속한 다음과 같은:</p>
<ul>
<li>영웅 이미지로 엄밀하게 움직여</li>
<li>경로의 이동 및 뒤</li>
<li>같은 경로 내에서 Crossfading 내용</li>
</ul>
<p>패턴을 직접 적용하려면 아래에서 연습을 따르십시오.</p>
<h2 id="example">예제</h2>
<p>예를 들어, 프레임이라고 불리는 사진 갤러리를 만들 수 있습니다.</p>
<p>우리는 영웅 이미지 (공유 요소)로 엄밀하게 변종하여 시작할 것입니다. 그 후에 실제 콘텐츠 (스펜스 공개)로 적재 골격을 시작하며 앞으로 방향 슬라이드를 추가하고 다시 탐색 (도보 전환), 사진 탭 (사메 루트 전환) 사이에 전환을위한 크로스 페이드와 마무리합니다.</p>
<p>이 예제에서 사용되는 리소스를 찾을 수 있습니다.</p>
<ul>
<li><a href="https://react-view-transitions-demo.labs.vercel.dev">계정 만들기</a></li>
<li><a href="https://github.com/nextjs/react-view-transitions-demo">Code</a></li>
</ul>
<p>설정이 필요없는 App Router에서 전환 작업을 볼 수 있습니다. React 19.3은 <code>&lt;ViewTransition&gt;</code> 컴포넌트와 <code>addTransitionType</code> API를 이 가이드에서 사용합니다.</p>
<blockquote>
<p><strong>Note:</strong></p>
<p>React의 통합은 새로운 View Transitions API 기능을 사용합니다 (전환 유형과 <code>view-transition-class</code>), Chromium 125+ 및 최근 Safari 및 Firefox 버전에서 사용할 수 있습니다. 일부 애니메이션은 Safari에서 다르게 동작할 수 있습니다. 브라우저 지원 없이, 애플리케이션은 일반적으로 작동; 전환은 영향을 미치지 않습니다.</p>
</blockquote>
<p>React의 <code>ViewTransition</code> 컴포넌트를 가져 오기 :</p>
<pre data-lang="tsx"><code>import { ViewTransition } from 'react'</code></pre>
<p><code>&lt;ViewTransition&gt;</code> 애니메이션은 트랜지션스, <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a>, <a href="https://react.dev/reference/react/useDeferredValue">useDeferredValue</a>에서 활성화됩니다. <code>setState</code> 통화는 트리거하지 않습니다. <code>&lt;Link&gt;</code>, <code>router.push()</code>, <code>router.replace()</code>과 함께 탐색하면 <code>&lt;ViewTransition&gt;</code> 애니메이션이 자동으로 활성화됩니다. <a href="#/docs/app/guides/view-transitions#browser-history-navigation">브라우저의 역사 탐색</a>은이 애니메이션을 트리거하지 않습니다. <a href="https://react.dev/reference/react/useTransition">↗ Transitions</a></p>
<h3 id="step-1-morph-a-thumbnail-into-a-hero-image">단계 1: 엄밀한 영웅 이미지로</h3>
<p>갤러리는 그리드에 사진이 표시됩니다. 사진 클릭은 같은 이미지의 더 큰 버전으로 세부 페이지를 엽니다. 전환없이, 엄밀은 사라지고 영웅은 나타납니다. 아무것도 시각적으로 연결. 사용자는 올바른 사진을 클릭 한 세부 페이지를 스캔해야 합니다.</p>
<p>모션 디자인에서, 객체가 절단을 통해 지속성을 전달할 때. 시청자는 같은 것을보고, 교체하지. 이것은 가장 중요한 전환 패턴입니다 : 공유 요소 형태.</p>
<p>그리드 엄밀과 <code>&lt;ViewTransition&gt;</code>의 세부 영웅을 모두 <code>name</code>로 포장 :</p>
<pre data-lang='tsx title="components/photo-grid.tsx"'><code>import { ViewTransition } from 'react'
import Image from 'next/image'
import Link from 'next/link'

function PhotoGrid({ photos }) {
  return (
    &lt;div className="grid grid-cols-3 gap-3"&gt;
      {photos.map((photo) =&gt; (
        &lt;Link key={photo.id} href={\`/photo/\${photo.id}\`}&gt;
          &lt;ViewTransition name={\`photo-\${photo.id}\`}&gt;
            &lt;Image src={photo.src} alt={photo.title} /&gt;
          &lt;/ViewTransition&gt;
        &lt;/Link&gt;
      ))}
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/photo/[id]/photo-content.tsx"'><code>import { ViewTransition } from 'react'
import Image from 'next/image'

async function PhotoContent({ id }) {
  const photo = await getPhoto(id)

  return (
    &lt;ViewTransition name={\`photo-\${photo.id}\`}&gt;
      &lt;div style={{ position: 'relative', aspectRatio: '3 / 2' }}&gt;
        &lt;Image src={photo.src} alt={photo.title} fill /&gt;
      &lt;/div&gt;
    &lt;/ViewTransition&gt;
  )
}</code></pre>
<p><code>name</code> prop은 identity를 만듭니다. React는 이전과 새 페이지에 동일한 <code>name</code>과 동일한 요소를 찾아서 크기와 위치가 자동으로 나타납니다. 더 많은 props가 morph에 대해 작업할 필요가 없습니다.</p>
<p>이제 엄지나일을 클릭하시면, 그리드 셀에서 영웅 슬롯으로 이미지 스케일과 재위치가 됩니다. <code>&lt;Link href="/"&gt;</code>을 가진 갤러리로 돌아와서 morph를 반전합니다. 사용자는 하나의 객체를 움직이지 않고 두 객체를 스와핑합니다.</p>
<p>morph는 목적지 내용이 탐색과 같은 커밋에서 렌더링 할 때 재생합니다. (캐드) 페이지. 목적지가 첫 번째로 중단되면 쌍 형태가없고, 해당 입력 애니메이션과 같은 내용이 도착했을 때.</p>
<h4 id="customizing-the-morph-animation">morph 애니메이션을 사용자 정의하는 것</h4>
<p><code>morph</code>는 CSS가 없는 작품입니다. 그것을 사용자 정의하려면 <code>default="none"</code>와 함께 <code>share="morph"</code>을 추가하십시오. <code>share</code> prop은 <code>morph</code> 클래스를 이미지 전환으로 할당합니다. CSS의 표현을 목표로 할 수 있습니다. 예를 들어 <code>morph</code> 중간 Flight를 <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/blur">blur</a> 키 프레임으로 부드럽게합니다.</p>
<pre data-lang="tsx"><code>&lt;ViewTransition name={\`photo-\${photo.id}\`} share="morph" default="none"&gt;
  &lt;Image src={photo.src} alt={photo.title} /&gt;
&lt;/ViewTransition&gt;</code></pre>
<p>단계 1 스니펫 (<code>photo-grid.tsx</code> 및 <code>photo-content.tsx</code>)에 동일한 제안을 추가합니다. <code>default="none"</code>는 각 관련 전환에 자신의 크로스 페이드를 실행에서 각 이름을 지었다. 이외, 모든 <code>&lt;ViewTransition&gt;</code>는 페이지에 어떤 전환이 실행될 때마다 존재합니다. <code>default="none"</code>을 이름을 넣을 때, <code>share</code>를 지키십시오. <code>default="none"</code>와 <code>share</code> prop이 없는 쌍은 침묵하게 멈춰.</p>
<pre data-lang='css title="app/globals.css"'><code>::view-transition-group(.morph) {
  animation-duration: 400ms;
}
::view-transition-image-pair(.morph) {
  animation-name: via-blur;
}
@keyframes via-blur {
  30% {
    filter: blur(3px);
  }
}</code></pre>
<p>흐릿한 숨은 픽셀 수준의 간섭을 숨깁니다. 400ms에서, morph는 등록하기가 충분히 느립니다 그러나 빨리 직접 느끼기 위하여.</p>
<h3 id="step-2-animate-loading-states-with-suspense-reveals">단계 2: Suspense와 함께 심각한 선적 국가는 계시합니다</h3>
<p>사진 세부 사항 페이지는 콘텐츠가 비동기적으로로드합니다. 데이터가 비행 중에는 Suspense 경계가 골격을 보여줍니다. 데이터가 해결되면 골격은 실제 콘텐츠로 대체됩니다.</p>
<p>전환없이, 스왑은 즉시입니다. 스켈레톤 밴시와 콘텐츠 팝.</p>
<p>모션 디자인에서 수직 방향은 계층 구조가 필요합니다. 콘텐츠가 도착을 이동합니다. 콘텐츠가 아래로 이동합니다. 쌍은 함께 손바닥을 만듭니다. 위쪽 홀더는 실제 일에 수확합니다.</p>
<p><code>ViewTransition</code>에서 출구 애니메이션으로 스스펜스 떨어짐을 감싸고 <code>ViewTransition</code>의 컨텐츠를 입력 애니메이션으로 변환합니다.</p>
<pre data-lang='tsx title="app/photo/[id]/page.tsx"'><code>import { Suspense, ViewTransition } from 'react'

export default async function PhotoPage({ params }) {
  const { id } = await params

  return (
    &lt;Suspense
      fallback={
        &lt;ViewTransition exit="slide-down" default="none"&gt;
          &lt;PhotoContentSkeleton /&gt;
        &lt;/ViewTransition&gt;
      }
    &gt;
      &lt;ViewTransition enter="slide-up" default="none"&gt;
        &lt;PhotoContent id={id} /&gt;
      &lt;/ViewTransition&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>단계 1에서 <code>default="none"</code>은 공유 요소 형태와 같은 관련 전환 중에 발생하지 않고 <code>ViewTransition</code>를 방지합니다.</p>
<p>CSS 애니메이션은 비대칭 타이밍을 사용합니다. 출구는 빠른 (150ms)입니다. 입력 페이드는 슬라이더 운동이 더 긴 (400ms) 동안 출구가 완료 될 때까지 느리고 (210ms) 지연됩니다.</p>
<pre data-lang='css title="app/globals.css"'><code>:root {
  --duration-exit: 150ms;
  --duration-enter: 210ms;
  --duration-move: 400ms;
}

::view-transition-old(.slide-down) {
  animation:
    var(--duration-exit) ease-out both fade reverse,
    var(--duration-exit) ease-out both slide-y reverse;
}
::view-transition-new(.slide-up) {
  animation:
    var(--duration-enter) ease-in var(--duration-exit) both fade,
    var(--duration-move) ease-in both slide-y;
}

@keyframes fade {
  from {
    filter: blur(3px);
    opacity: 0;
  }
  to {
    filter: blur(0);
    opacity: 1;
  }
}
@keyframes slide-y {
  from {
    transform: translateY(10px);
  }
  to {
    transform: translateY(0);
  }
}</code></pre>
<p>asymmetry는 정의한다. 오래된 내용이 빨리 떠나야하므로주의를 위해 경쟁하지 않습니다. 새로운 내용이 더 부드럽게 도착해야하므로 사용자는 등록 시간이 있습니다. 입력 fade에 <code>var(--duration-exit)</code> 지연은 새로운 내용이 눈에 보이는 전에 떠나기 전에 오래된 내용에 대한 대기를 의미합니다.</p>
<p>페이지를 새로 고침하면 골격 슬라이드가 아래로 펼치고, 순간이 실제 콘텐츠가 위로 펴고 퇴색합니다.</p>
<h3 id="step-3-add-directional-motion-for-navigation">3 단계 : 항법을위한 방향 모션 추가</h3>
<p>갤러리는 이제 이미지와 애니메이션 로드 상태를 변형했습니다. 그러나 페이지 사이 탐색는 여전히 방향 신호가 없습니다. 앞으로와 뒤 항법은 동일합니다. 사용자는 앱으로 옮긴 후 이전 페이지로 돌아갈 수 있는 애니메이션에서 말할 수 없습니다.</p>
<p>영화와 애니메이션에서, 수평한 방향은 공간 위치를 암호로 합니다. 왼쪽으로 진행하는 것은 앞으로 진행하는 것입니다 (왼쪽으로 오른쪽 언어에서 페이지를 돌리기). 오른쪽으로 이동하면 다시 이동. 이 규칙은 그렇게 불쾌감을 느끼게하는 것이 편두어졌습니다.</p>
<p><code>transitionTypes</code> prop을 <code>&lt;Link&gt;</code>에서 태그 전달 탐색에 사용합니다.</p>
<pre data-lang='tsx title="components/photo-grid.tsx"'><code>&lt;Link href={\`/photo/\${photo.id}\`} transitionTypes={['nav-forward']}&gt;
  {/* photo thumbnail */}
&lt;/Link&gt;</code></pre>
<p>앱 내 다른 링크에 대해 동일한 패턴이 작동합니다. 예를 들어, 사진 세부 페이지에서 이전 / 다음 화살표는 <code>nav-back</code> 및 <code>nav-forward</code>를 사용하여 해당 방향으로 animate를 사용할 수 있습니다.</p>
<p>이전 페이지로 사용자를 돌려주는 링크의 경우, <code>nav-back</code>을 사용하십시오.</p>
<pre data-lang='tsx title="app/photo/[id]/page.tsx"'><code>&lt;Link href="/" transitionTypes={['nav-back']}&gt;
  ← Gallery
&lt;/Link&gt;</code></pre>
<p>전환 유형은 자동이 아닙니다. 앱의 탐색 계층에 기반한 "앞으로"및 "뒤로" 링크가 있는지 결정하십시오.</p>
<p>그런 다음 <code>ViewTransition</code>의 페이지 콘텐츠를 감싸는 것은 방향 애니메이션에 전환 유형 :</p>
<pre data-lang='tsx title="app/photo/[id]/page.tsx"'><code>&lt;ViewTransition
  enter={{
    'nav-forward': 'nav-forward',
    'nav-back': 'nav-back',
    default: 'none',
  }}
  exit={{
    'nav-forward': 'nav-forward',
    'nav-back': 'nav-back',
    default: 'none',
  }}
  default="none"
&gt;
  {/* page content */}
&lt;/ViewTransition&gt;</code></pre>
<p><code>enter</code>과 <code>exit</code> props는 전환 유형에 의해 키워진 객체를 허용합니다. 탐색이 <code>nav-forward</code> 유형으로 이동할 때 <code>exit</code> 애니메이션 슬라이드 오래된 콘텐츠 왼쪽과 <code>enter</code> 애니메이션 슬라이드 오른쪽에서 새로운 콘텐츠를 슬라이드합니다. <code>default: "none"</code>는 타입이 없는 전환을 보장합니다(<code>router.refresh()</code>, Suspense reveals)는 방향 애니메이션을 생성하지 않습니다.</p>
<p>모든 참여 페이지를 동시에 감싸기. 갤러리를 들어 앞으로 탐색을 슬라이드하고 <code>nav-back</code>에 다시, 그 페이지는 동일한 래퍼를 필요로한다. 각 <code>page.tsx</code>의 래퍼를 배치, 레이아웃이 아닙니다. 네비게이션의 묶음을 갖는 레이아웃은, 입력하고 출구는 결코 거기 불지 않습니다:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>&lt;ViewTransition
  enter={{
    'nav-forward': 'nav-forward',
    'nav-back': 'nav-back',
    default: 'none',
  }}
  exit={{
    'nav-forward': 'nav-forward',
    'nav-back': 'nav-back',
    default: 'none',
  }}
  default="none"
&gt;
  &lt;PhotoGrid photos={photos} /&gt;
&lt;/ViewTransition&gt;</code></pre>
<p>방향 슬라이드의 CSS</p>
<pre data-lang='css title="app/globals.css"'><code>::view-transition-old(.nav-forward) {
  --slide-offset: -60px;
  animation:
    150ms ease-in both fade reverse,
    400ms ease-in-out both slide reverse;
}
::view-transition-new(.nav-forward) {
  --slide-offset: 60px;
  animation:
    210ms ease-out 150ms both fade,
    400ms ease-in-out both slide;
}

::view-transition-old(.nav-back) {
  --slide-offset: 60px;
  animation:
    150ms ease-in both fade reverse,
    400ms ease-in-out both slide reverse;
}
::view-transition-new(.nav-back) {
  --slide-offset: -60px;
  animation:
    210ms ease-out 150ms both fade,
    400ms ease-in-out both slide;
}

@keyframes slide {
  from {
    translate: var(--slide-offset);
  }
  to {
    translate: 0;
  }
}</code></pre>
<p>60px 오프셋은 화면의 빠른 움직임 요소를 추적하지 않고 방향을 통신하는 것이 충분합니다.</p>
<h4 id="anchoring-the-header">헤더를 닻</h4>
<p>방향 슬라이드 중, 헤더는 이동하지 않아야합니다. 슬라이딩 헤더는 사용자의 공간 앵커를 깰. 그들은 콘텐츠가 이동되지 않는 것을 이해하기 위해 한 고정 참조 포인트가 필요합니다.</p>
<p>헤더를 <code>viewTransitionName</code>로 할당하고 CSS에서 애니메이션을 억제하십시오.</p>
<pre data-lang='tsx title="components/header.tsx"'><code>&lt;header style={{ viewTransitionName: 'site-header' }}&gt;
  {/* navigation links */}
&lt;/header&gt;</code></pre>
<pre data-lang='css title="app/globals.css"'><code>::view-transition-group(site-header) {
  animation: none;
  z-index: 100;
}
::view-transition-old(site-header) {
  display: none;
}
::view-transition-new(site-header) {
  animation: none;
}</code></pre>
<p>이전 스냅 샷의 <code>display: none</code>은 오래된 새로운 헤더가 간략하게 볼 수있는 플래시를 방지합니다. <code>z-index: 100</code>는 슬라이딩 내용의 위 헤더 렌더링을 보장합니다.</p>
<p>사진으로 이동하면 콘텐츠 슬라이드가 왼쪽으로 이동합니다. "← Gallery"링크를 클릭하면 (<code>nav-back</code>), 콘텐츠 슬라이드가 오른쪽으로 표시됩니다. 헤더는 전환을 통해 고정됩니다.</p>
<h4 id="browser-history-navigation">브라우저의 역사 탐색</h4>
<p>브라우저 뒤와 앞으로 단추, 역사 swipe 제스처, <code>router.back()</code> 및 <code>router.forward()</code>는 공유 요소 형태를 포함하여 전이적인 애니메이션을 트리거하지 않습니다. Next.js는 <code>popstate</code>를 통해 이러한 탐색을 처리하며 React는 스크롤과 양식 복원을 보존하기 위해 전환 애니메이션을 건너 뛰는 것을 의미합니다. 일치 <code>name</code> 버팀대는이 행동을 변경하지 않습니다. <a href="https://react.dev/reference/react/ViewTransition#building-view-transition-enabled-routers">↗ React skips view transition animations</a></p>
<p>갤러리에 돌아 가기를 위해서는 <code>&lt;Link href="/"&gt;</code> 위를 사용하십시오. 브라우저 역사보다 새로운 탐색을 시작합니다. <code>name</code> props를 일치하면 공유 요소 형태를 활성화하고 <code>transitionTypes={['nav-back']}</code>는 방향 슬라이드를 선택합니다.</p>
<h4 id="keeping-the-page-interactive">페이지의 상호 작용을 유지</h4>
<p>전환이 실행되는 동안, <code>::view-transition</code> 오버레이 캡처 포인터 이벤트, 그래서 애니메이션이 손실되는 동안 클릭. 그들은 라이브 페이지로 전달하자:</p>
<pre data-lang='css title="app/globals.css"'><code>::view-transition {
  pointer-events: none;
}</code></pre>
<p>이 복원은 불명한 내용에 대한 상호 작용. 아직 분기 참가자 (닻 헤더와 같은)의 이름을 딴 것을 경고, 그래서 전환을 계속하고 naming 요소를 빠르게 클릭하고 방지.</p>
<h4 id="respecting-reduced-motion">감소된 모션</h4>
<p>방향 슬라이드는 viewport를 통해 물리적 움직임을 시뮬레이션합니다. 이것은 모션 감도에 가장 일반적인 트리거입니다. Morphs, 계시, 그리고 crossfades는 더 적은 위험을 일어 낸다. 그들은 더 작은 지역에 영향을 받지 않고, 위치에 의존하지.</p>
<p>가장 간단한 방법은 모든 애니메이션 지속 시간을 비활성화하는 것입니다 :</p>
<pre data-lang='css title="app/globals.css"'><code>@media (prefers-reduced-motion: reduce) {
  ::view-transition-old(*),
  ::view-transition-new(*),
  ::view-transition-group(*) {
    animation-duration: 0s !important;
    animation-delay: 0s !important;
  }
}</code></pre>
<p>애니메이션 없이, 콘텐츠는 즉시, 이는 브라우저의 기본 동작이다. 더 세련된 접근법은 교차로와 불투명 전환을 보존하고 위치 운동을 제거하면서. 이 위에 <a href="https://css-tricks.com/nuking-motion-with-prefers-reduced-motion/">"No Motion Isn't Always prefers-reduced-motion"</a>을 참조하십시오.</p>
<h3 id="step-4-crossfade-content-within-the-same-route">4 단계 : 동일한 경로 내에서 Crossfade 내용</h3>
<p>갤러리에는 탭이있는 사진가 섹션이 있습니다. 각 탭은 다른 사진 작가의 사진을 보여줍니다, 하지만 루트 구조는 동일합니다: <code>/collection/[slug]</code>. 탭을 클릭해서 새로운 페이지로 이동하지 않습니다. 동일한 컨테이너 내에서의 전환 내용과 같습니다.</p>
<p>방향 슬라이드는 여기에 잘못 될 것입니다. 슬라이드는 "새 자리에 이동." 교차로는 "소매 장소, 다른 콘텐츠"를 통신합니다. 컨테이너의 지속성 (지속성), 단지 그리드 내부의 변경 (스왑).</p>
<p><code>ViewTransition</code>을 <code>key</code>로 사용하여 현재 슬러그로 설정하십시오. <code>key</code>가 변경되면 React는 이전과 새로운 내용 사이의 전환을 유발합니다.</p>
<pre data-lang='tsx title="app/collection/[slug]/page.tsx"'><code>import { Suspense, ViewTransition } from 'react'

export default async function CollectionPage({ params }) {
  const { slug } = await params

  return (
    &lt;Suspense fallback={&lt;CollectionGridSkeleton /&gt;}&gt;
      &lt;ViewTransition
        key={slug}
        name="collection-content"
        share="auto"
        enter="auto"
        default="none"
      &gt;
        &lt;CollectionGrid slug={slug} /&gt;
      &lt;/ViewTransition&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p><code>share="auto"</code> and <code>enter="auto"</code> props tell React to use its default crossfade 생기. <code>name</code> prop은 컨테이너를 정체성을 부여하므로 React는 어떤 것을 알 수 있습니다. 네비게이션은 전환을 트리거합니다. <code>key={slug}</code> 변경은 React는 in-place update 대신 Exit/enter pair(activating <code>share</code>)로 이전과 새로운 콘텐츠를 처리합니다.</p>
<p>사진 탭을 클릭하면 그리드 크로스 페이드. 탭 바와 주변 레이아웃이 이동하지 않습니다. 국가간에 사진 그리드 전환 만.</p>
<h2 id="next-steps">다음 단계</h2>
<p>이제는 탐색 중 의미를 전달하기 위해 전환을 사용하는 방법을 알고 있습니다. 공유 요소는 경로의 continuity를 통신합니다. Suspense는 animate 선적 handoffs를 계시합니다. 방향 슬라이드는 내비게이션을 인코딩합니다. Crossfades 신호 내용은 동일한 위치 안에 변화합니다.</p>
<p>각 패턴은 사용자의 다른 질문에 답합니다.</p>
<table>
<thead>
<tr>
<th>패턴</th>
<th>통신하는 것</th>
</tr>
</thead>
<tbody><tr>
<td>Shared Element (morph)</td>
<td>"Same 일, 더 깊은 것"</td>
</tr>
<tr>
<td>Suspense의 공개</td>
<td>"데이터로드"</td>
</tr>
<tr>
<td>방향 슬라이드</td>
<td>"앞으로 이동 / 돌아 오기"라고</td>
</tr>
<tr>
<td>동일한 루트 크로스 페이드</td>
<td>"소메 장소, 다른 내용"</td>
</tr>
</tbody></table>
<p>API 세부 사항과 더 많은 패턴</p>
<ul>
<li>링크 <code>transitionTypes</code> 버 <a href="#/docs/app/api-reference/components/link#transitiontypes">↗ Link transitionTypes prop</a></li>
<li><a href="#/docs/app/api-reference/functions/use-router">useRouter</a>, <code>push()</code> 및 <code>replace()</code>에서 <code>transitionTypes</code>를 지원</li>
<li><a href="https://react.dev/reference/react/ViewTransition">React ViewTransition 컴포넌트</a></li>
<li>이 가이드에서 CSS를 완료 — 모든 키프레임과 한 파일에서 전환 규칙을 볼 <a href="https://github.com/nextjs/react-view-transitions-demo/blob/main/src/app/globals.css">↗ Complete CSS from this guide</a></li>
</ul>
`,
  en: `<p>In web apps, route changes replace the entire page at once. One set of elements disappears, another appears, with no visual connection between them. A user selects a photo thumbnail to view it in detail on another page. They are the same image, but nothing on screen communicates that.</p>
<p>Apps that need these transitions typically rely on complex animation libraries that manage mount/unmount lifecycles, track element positions across routes, and coordinate timing manually, to animate how elements enter, exit, and move between states.</p>
<p>React's <code>&lt;ViewTransition&gt;</code> component integrates with the browser's <a href="https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API">View Transitions API</a> to handle this declaratively. You name the elements that should persist, and the browser animates between their old and new positions.</p>
<p>This guide walks through four patterns that cover the most common cases: morphing shared elements, animating loading states, adding directional navigation, and crossfading content within the same route.</p>
<h2 id="add-view-transitions-with-an-agent">Add view transitions with an agent</h2>
<p>The <a href="https://skills.sh/vercel-labs/agent-skills/vercel-react-view-transitions"><code>vercel-react-view-transitions</code></a> skill teaches a coding agent the patterns in this guide, plus the CSS recipes and troubleshooting for applying them to an existing app.</p>
<p>Install the skill:</p>
<pre data-lang='bash title="Terminal"'><code>npx skills add vercel-labs/agent-skills --skill vercel-react-view-transitions</code></pre>
<p>Then prompt the agent with something like:</p>
<p>Add view transitions to this app using the vercel-react-view-transitions skill.</p>
<p>Or prompt for a specific transition, such as:</p>
<ul>
<li>Morphing a thumbnail into a hero image</li>
<li>Sliding between routes forward and back</li>
<li>Crossfading content within the same route</li>
</ul>
<p>To apply the patterns yourself, follow the walkthrough below.</p>
<h2 id="example">Example</h2>
<p>As an example, we'll build a photography gallery called <em>Frames</em>.</p>
<p>We'll start by morphing a thumbnail into a hero image (shared elements), then animate the loading skeleton into real content (Suspense reveals), add directional slides for forward and back navigation (route transitions), and finish with crossfades for switching between photographer tabs (same-route transitions).</p>
<p>You can find the resources used in this example here:</p>
<ul>
<li><a href="https://react-view-transitions-demo.labs.vercel.dev">Demo</a></li>
<li><a href="https://github.com/nextjs/react-view-transitions-demo">Code</a></li>
</ul>
<p>View transitions work in the App Router with no configuration. React 19.3 includes the <code>&lt;ViewTransition&gt;</code> component and <code>addTransitionType</code> API used in this guide.</p>
<blockquote>
<p><strong>Note:</strong></p>
<p>React's integration uses newer View Transitions API features (transition types and <code>view-transition-class</code>), available in Chromium 125+ and recent Safari and Firefox versions. Some animations may behave differently in Safari. Without browser support, your application works normally; the transitions do not animate.</p>
</blockquote>
<p>Import the <code>ViewTransition</code> component from React:</p>
<pre data-lang="tsx"><code>import { ViewTransition } from 'react'</code></pre>
<p><code>&lt;ViewTransition&gt;</code> animations are activated by <a href="https://react.dev/reference/react/useTransition">Transitions</a>, <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a>, and <a href="https://react.dev/reference/react/useDeferredValue"><code>useDeferredValue</code></a>. Regular <code>setState</code> calls do not trigger them. In Next.js, navigations with <code>&lt;Link&gt;</code>, <code>router.push()</code>, and <code>router.replace()</code> are transitions, so <code>&lt;ViewTransition&gt;</code> animations activate automatically. <a href="#/docs/app/guides/view-transitions#browser-history-navigation">Browser history navigation</a> does not trigger these animations.</p>
<h3 id="step-1-morph-a-thumbnail-into-a-hero-image">Step 1: Morph a thumbnail into a hero image</h3>
<p>The gallery displays photos in a grid. Clicking a photo opens a detail page with a larger version of the same image. Without transitions, the thumbnail disappears and the hero appears. Nothing connects them visually. The user has to scan the detail page to confirm they clicked the right photo.</p>
<p>In motion design, when an object persists across a cut, it communicates continuity. The viewer understands they are looking at the same thing, not a replacement. This is the most important transition pattern: <strong>shared element morphing</strong>.</p>
<p>Wrap both the grid thumbnail and the detail hero in <code>&lt;ViewTransition&gt;</code> with the same <code>name</code>:</p>
<pre data-lang='tsx title="components/photo-grid.tsx"'><code>import { ViewTransition } from 'react'
import Image from 'next/image'
import Link from 'next/link'

function PhotoGrid({ photos }) {
  return (
    &lt;div className="grid grid-cols-3 gap-3"&gt;
      {photos.map((photo) =&gt; (
        &lt;Link key={photo.id} href={\`/photo/\${photo.id}\`}&gt;
          &lt;ViewTransition name={\`photo-\${photo.id}\`}&gt;
            &lt;Image src={photo.src} alt={photo.title} /&gt;
          &lt;/ViewTransition&gt;
        &lt;/Link&gt;
      ))}
    &lt;/div&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/photo/[id]/photo-content.tsx"'><code>import { ViewTransition } from 'react'
import Image from 'next/image'

async function PhotoContent({ id }) {
  const photo = await getPhoto(id)

  return (
    &lt;ViewTransition name={\`photo-\${photo.id}\`}&gt;
      &lt;div style={{ position: 'relative', aspectRatio: '3 / 2' }}&gt;
        &lt;Image src={photo.src} alt={photo.title} fill /&gt;
      &lt;/div&gt;
    &lt;/ViewTransition&gt;
  )
}</code></pre>
<p>The <code>name</code> prop creates identity. React finds elements with the same name on the old and new pages, then animates between their size and position automatically. No additional props are needed for the morph to work.</p>
<p>If we click a thumbnail now, the image scales and repositions from its grid cell to the hero slot. Returning to the gallery with a <code>&lt;Link href="/"&gt;</code> reverses the morph. The user sees one object moving, not two objects swapping.</p>
<p>The morph plays when the destination content renders in the same commit as the navigation, which is the case with prefetched (cached) pages. If the destination suspends into a fallback first, no pair forms, and the content animates with its enter animation instead when it arrives.</p>
<h4 id="customizing-the-morph-animation">Customizing the morph animation</h4>
<p>The morph works without any CSS. To customize it, add <code>share="morph"</code> together with <code>default="none"</code>. The <code>share</code> prop assigns the <code>morph</code> class to the view transition, which you can target with CSS pseudo-elements. For example, to soften the morph mid-flight with a <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/blur"><code>blur</code></a> keyframe:</p>
<pre data-lang="tsx"><code>&lt;ViewTransition name={\`photo-\${photo.id}\`} share="morph" default="none"&gt;
  &lt;Image src={photo.src} alt={photo.title} /&gt;
&lt;/ViewTransition&gt;</code></pre>
<p>Add the same props to both Step 1 snippets (<code>photo-grid.tsx</code> and <code>photo-content.tsx</code>). <code>default="none"</code> keeps each named image from running its own crossfade on every unrelated transition. Without it, every named <code>&lt;ViewTransition&gt;</code> animates whenever any transition runs on the page. When you add <code>default="none"</code> to a named pair, keep the explicit <code>share</code>. With <code>default="none"</code> and no <code>share</code> prop, the pair silently stops morphing.</p>
<pre data-lang='css title="app/globals.css"'><code>::view-transition-group(.morph) {
  animation-duration: 400ms;
}
::view-transition-image-pair(.morph) {
  animation-name: via-blur;
}
@keyframes via-blur {
  30% {
    filter: blur(3px);
  }
}</code></pre>
<p>The blur hides pixel-level interpolation artifacts during the transition. At 400ms, the morph is slow enough to register but fast enough to feel direct.</p>
<h3 id="step-2-animate-loading-states-with-suspense-reveals">Step 2: Animate loading states with Suspense reveals</h3>
<p>The photo detail page loads its content asynchronously. While data is in flight, a Suspense boundary shows a skeleton. When the data resolves, the skeleton is replaced by the real content.</p>
<p>Without a transition, the swap is instant. The skeleton vanishes and the content pops in.</p>
<p>In motion design, vertical direction encodes hierarchy. Content sliding up communicates arrival. Content sliding down communicates departure. The pair together creates a handoff: the placeholder yields to the real thing.</p>
<p>Wrap the Suspense fallback in a <code>ViewTransition</code> with an exit animation, and the content in a <code>ViewTransition</code> with an enter animation:</p>
<pre data-lang='tsx title="app/photo/[id]/page.tsx"'><code>import { Suspense, ViewTransition } from 'react'

export default async function PhotoPage({ params }) {
  const { id } = await params

  return (
    &lt;Suspense
      fallback={
        &lt;ViewTransition exit="slide-down" default="none"&gt;
          &lt;PhotoContentSkeleton /&gt;
        &lt;/ViewTransition&gt;
      }
    &gt;
      &lt;ViewTransition enter="slide-up" default="none"&gt;
        &lt;PhotoContent id={id} /&gt;
      &lt;/ViewTransition&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>As in Step 1, <code>default="none"</code> prevents this <code>ViewTransition</code> from animating during unrelated transitions, like the shared element morph.</p>
<p>The CSS animations use asymmetric timing. The exit is fast (150ms). The enter fade is slower (210ms) and delayed until the exit completes, while its slide movement runs longer (400ms):</p>
<pre data-lang='css title="app/globals.css"'><code>:root {
  --duration-exit: 150ms;
  --duration-enter: 210ms;
  --duration-move: 400ms;
}

::view-transition-old(.slide-down) {
  animation:
    var(--duration-exit) ease-out both fade reverse,
    var(--duration-exit) ease-out both slide-y reverse;
}
::view-transition-new(.slide-up) {
  animation:
    var(--duration-enter) ease-in var(--duration-exit) both fade,
    var(--duration-move) ease-in both slide-y;
}

@keyframes fade {
  from {
    filter: blur(3px);
    opacity: 0;
  }
  to {
    filter: blur(0);
    opacity: 1;
  }
}
@keyframes slide-y {
  from {
    transform: translateY(10px);
  }
  to {
    transform: translateY(0);
  }
}</code></pre>
<p>The asymmetry is deliberate. Old content should leave quickly so it does not compete for attention. New content should arrive more gently so the user has time to register it. The <code>var(--duration-exit)</code> delay on the enter fade means the new content waits for the old content to finish leaving before it becomes visible.</p>
<p>If we refresh the page, the skeleton slides down and fades out, and a moment later the real content slides up and fades in.</p>
<h3 id="step-3-add-directional-motion-for-navigation">Step 3: Add directional motion for navigation</h3>
<p>The gallery now has morphing images and animated loading states. But navigating between pages still has no directional signal. Forward and back navigations look identical. The user cannot tell from the animation whether they moved deeper into the app or returned to a previous page.</p>
<p>In film and animation, horizontal direction encodes spatial position. Moving left means progressing forward (like turning a page in a left-to-right language). Moving right means going back. This convention is so ingrained that violating it feels disorienting.</p>
<p>Use the <code>transitionTypes</code> prop on <code>&lt;Link&gt;</code> to tag forward navigations:</p>
<pre data-lang='tsx title="components/photo-grid.tsx"'><code>&lt;Link href={\`/photo/\${photo.id}\`} transitionTypes={['nav-forward']}&gt;
  {/* photo thumbnail */}
&lt;/Link&gt;</code></pre>
<p>The same pattern works for other links within the app. For example, previous/next arrows on a photo detail page can use <code>nav-back</code> and <code>nav-forward</code> to animate in the corresponding direction.</p>
<p>For links that return the user to a previous page, use <code>nav-back</code>:</p>
<pre data-lang='tsx title="app/photo/[id]/page.tsx"'><code>&lt;Link href="/" transitionTypes={['nav-back']}&gt;
  ← Gallery
&lt;/Link&gt;</code></pre>
<p>The transition type is not automatic. You decide which links are "forward" and which are "back" based on your app's navigation hierarchy.</p>
<p>Then wrap page content in a <code>ViewTransition</code> that maps transition types to directional animations:</p>
<pre data-lang='tsx title="app/photo/[id]/page.tsx"'><code>&lt;ViewTransition
  enter={{
    'nav-forward': 'nav-forward',
    'nav-back': 'nav-back',
    default: 'none',
  }}
  exit={{
    'nav-forward': 'nav-forward',
    'nav-back': 'nav-back',
    default: 'none',
  }}
  default="none"
&gt;
  {/* page content */}
&lt;/ViewTransition&gt;</code></pre>
<p>The <code>enter</code> and <code>exit</code> props accept an object keyed by transition type. When a navigation carries the <code>nav-forward</code> type, the exit animation slides old content left and the enter animation slides new content in from the right. The <code>default: "none"</code> ensures that transitions without a type (<code>router.refresh()</code>, Suspense reveals) produce no directional animation.</p>
<p>Wrap every participating page the same way. For the gallery to slide out on forward navigation and back in on <code>nav-back</code>, its page needs the same wrapper. Put the wrapper in each <code>page.tsx</code>, not the layout. Layouts persist across navigations, so enter and exit never fire there:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>&lt;ViewTransition
  enter={{
    'nav-forward': 'nav-forward',
    'nav-back': 'nav-back',
    default: 'none',
  }}
  exit={{
    'nav-forward': 'nav-forward',
    'nav-back': 'nav-back',
    default: 'none',
  }}
  default="none"
&gt;
  &lt;PhotoGrid photos={photos} /&gt;
&lt;/ViewTransition&gt;</code></pre>
<p>The CSS for directional slides:</p>
<pre data-lang='css title="app/globals.css"'><code>::view-transition-old(.nav-forward) {
  --slide-offset: -60px;
  animation:
    150ms ease-in both fade reverse,
    400ms ease-in-out both slide reverse;
}
::view-transition-new(.nav-forward) {
  --slide-offset: 60px;
  animation:
    210ms ease-out 150ms both fade,
    400ms ease-in-out both slide;
}

::view-transition-old(.nav-back) {
  --slide-offset: 60px;
  animation:
    150ms ease-in both fade reverse,
    400ms ease-in-out both slide reverse;
}
::view-transition-new(.nav-back) {
  --slide-offset: -60px;
  animation:
    210ms ease-out 150ms both fade,
    400ms ease-in-out both slide;
}

@keyframes slide {
  from {
    translate: var(--slide-offset);
  }
  to {
    translate: 0;
  }
}</code></pre>
<p>The 60px offset is enough to communicate direction without making the user track a fast-moving element across the screen.</p>
<h4 id="anchoring-the-header">Anchoring the header</h4>
<p>During directional slides, the header should not move. A sliding header breaks the user's spatial anchor. They need one fixed reference point to understand that the <em>content</em> moved, not the entire viewport.</p>
<p>Assign the header a <code>viewTransitionName</code> and suppress its animation in CSS:</p>
<pre data-lang='tsx title="components/header.tsx"'><code>&lt;header style={{ viewTransitionName: 'site-header' }}&gt;
  {/* navigation links */}
&lt;/header&gt;</code></pre>
<pre data-lang='css title="app/globals.css"'><code>::view-transition-group(site-header) {
  animation: none;
  z-index: 100;
}
::view-transition-old(site-header) {
  display: none;
}
::view-transition-new(site-header) {
  animation: none;
}</code></pre>
<p>The <code>display: none</code> on the old snapshot prevents a flash where both old and new headers are briefly visible. The <code>z-index: 100</code> ensures the header renders above the sliding content.</p>
<p>If we navigate forward to a photo, content slides left. If we click the "← Gallery" link (tagged with <code>nav-back</code>), content slides right. The header stays fixed throughout both transitions.</p>
<h4 id="browser-history-navigation">Browser history navigation</h4>
<p>Browser Back and Forward buttons, history swipe gestures, <code>router.back()</code>, and <code>router.forward()</code> do not trigger view transition animations, including shared element morphs. Next.js handles these navigations through <code>popstate</code>, for which <a href="https://react.dev/reference/react/ViewTransition#building-view-transition-enabled-routers">React skips view transition animations</a> to preserve scroll and form restoration. Matching <code>name</code> props do not change this behavior.</p>
<p>To animate a return to the gallery, use the <code>&lt;Link href="/"&gt;</code> above. It starts a new navigation rather than traversing browser history. Matching <code>name</code> props enable the shared element morph, and <code>transitionTypes={['nav-back']}</code> selects the directional slide.</p>
<h4 id="keeping-the-page-interactive">Keeping the page interactive</h4>
<p>While a transition runs, the <code>::view-transition</code> overlay captures pointer events, so clicks during the animation are lost. Let them pass through to the live page:</p>
<pre data-lang='css title="app/globals.css"'><code>::view-transition {
  pointer-events: none;
}</code></pre>
<p>This restores interactivity for unnamed content. Hit-testing still skips named participants (like the anchored header) for the transition's duration, so keep transitions short and avoid naming elements the user clicks rapidly.</p>
<h4 id="respecting-reduced-motion">Respecting reduced motion</h4>
<p>Directional slides simulate physical movement across the viewport. This is the most common trigger for motion sensitivity. Morphs, reveals, and crossfades carry less risk since they affect smaller areas or rely on opacity rather than position.</p>
<p>The simplest approach is to disable all animation durations:</p>
<pre data-lang='css title="app/globals.css"'><code>@media (prefers-reduced-motion: reduce) {
  ::view-transition-old(*),
  ::view-transition-new(*),
  ::view-transition-group(*) {
    animation-duration: 0s !important;
    animation-delay: 0s !important;
  }
}</code></pre>
<p>Without animation, content swaps instantly, which is the browser's default behavior. A more refined approach would preserve crossfades and opacity transitions while removing positional movement. See <a href="https://css-tricks.com/nuking-motion-with-prefers-reduced-motion/">"No Motion Isn't Always prefers-reduced-motion"</a> for more on this.</p>
<h3 id="step-4-crossfade-content-within-the-same-route">Step 4: Crossfade content within the same route</h3>
<p>The gallery has a photographer section with tabs. Each tab shows a different photographer's photos, but the route structure is the same: <code>/collection/[slug]</code>. Clicking between tabs does not feel like navigating to a new page. It feels like switching content within the same container.</p>
<p>A directional slide would be wrong here. Slides communicate "going to a new place." A crossfade communicates "same place, different content." The container persists (continuity), only the grid inside changes (swap).</p>
<p>Use a <code>ViewTransition</code> with <code>key</code> set to the current slug. When the key changes, React triggers a transition between the old and new content:</p>
<pre data-lang='tsx title="app/collection/[slug]/page.tsx"'><code>import { Suspense, ViewTransition } from 'react'

export default async function CollectionPage({ params }) {
  const { slug } = await params

  return (
    &lt;Suspense fallback={&lt;CollectionGridSkeleton /&gt;}&gt;
      &lt;ViewTransition
        key={slug}
        name="collection-content"
        share="auto"
        enter="auto"
        default="none"
      &gt;
        &lt;CollectionGrid slug={slug} /&gt;
      &lt;/ViewTransition&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>The <code>share="auto"</code> and <code>enter="auto"</code> props tell React to use its default crossfade animation. The <code>name</code> prop gives the container an identity so React knows what to animate. The navigation triggers the transition; the <code>key={slug}</code> change makes React treat the old and new content as an exit/enter pair (activating <code>share</code>) instead of an in-place update.</p>
<p>If we click between photographer tabs, the grid crossfades. The tab bar and surrounding layout do not move. Only the photo grid transitions between states.</p>
<h2 id="next-steps">Next steps</h2>
<p>You now know how to use view transitions to communicate meaning during navigation. Shared elements communicate continuity across routes. Suspense reveals animate loading handoffs. Directional slides encode navigation history. Crossfades signal content changes within the same location.</p>
<p>Each pattern answers a different question for the user:</p>
<table>
<thead>
<tr>
<th>Pattern</th>
<th>What it communicates</th>
</tr>
</thead>
<tbody><tr>
<td>Shared element (morph)</td>
<td>"Same thing, going deeper"</td>
</tr>
<tr>
<td>Suspense reveal</td>
<td>"Data loaded"</td>
</tr>
<tr>
<td>Directional slide</td>
<td>"Going forward / coming back"</td>
</tr>
<tr>
<td>Same-route crossfade</td>
<td>"Same place, different content"</td>
</tr>
</tbody></table>
<p>For API details and more patterns:</p>
<ul>
<li><a href="#/docs/app/api-reference/components/link#transitiontypes">Link <code>transitionTypes</code> prop</a></li>
<li><a href="#/docs/app/api-reference/functions/use-router"><code>useRouter</code></a>, which also supports <code>transitionTypes</code> in <code>push()</code> and <code>replace()</code></li>
<li><a href="https://react.dev/reference/react/ViewTransition">React <code>ViewTransition</code> component</a></li>
<li><a href="https://github.com/nextjs/react-view-transitions-demo/blob/main/src/app/globals.css">Complete CSS from this guide</a> — all keyframes and view transition rules in one file</li>
</ul>
`
})
