registerDocument("/docs/app/guides/preserving-ui-state", {
  ko: `<blockquote>
<p>알아 두기</p>
<p>이 가이드는 <a href="#/docs/app/getting-started/caching">캐시 컴포넌트</a>를 활성화합니다. 다음 설정 파일에서 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents: true</a>을 설정하여 사용 가능.</p>
</blockquote>
<p>캐시 컴포넌트 전에, 탐색을 통해 페이지 수준의 상태를 보존하는 것은 공유 레이아웃 또는 외부 상점을 사용하여 국가를 게양 같은 필수 작업 주위를 저장합니다. 캐시 컴포넌트로 Next.js는 상자에서 국가 및 DOM을 보존합니다. <a href="#/docs/app/getting-started/layouts-and-pages#nesting-layouts">↗ shared layout</a></p>
<p>Navigation: 엠에디터 도움말: 엠에디터 플러그 인 참조:Next.js 활동은 문서에서 DOM을 유지 (전시로 숨겨지은: 없음), 그래서 React 상태와 DOM 상태 모두 보존됩니다: 양식 초안, 스크롤 위치, 확장 <code>&lt;details&gt;</code> 요소, 비디오 재생 진행, 더. <a href="https://react.dev/reference/react/Activity">↗ &lt;Activity&gt;</a></p>
<p>Next.js는 최대 3개의 경로을 보존합니다. 그 위에 가장 오래된 경로은 evicted이고 신선한 재 렌더링됩니다.</p>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/functions/use-router#bfcacheid">useRouter().bfcacheId</a>을 <a href="https://react.dev/learn/preserving-and-resetting-state#option-2-resetting-state-with-a-key">React key</a>로 사용하세요: 단일 <code>&lt;Fragment key={bfcacheId}&gt;</code>는 푸시에 전체 서브 트리를 재설정하거나 탐색을 대체합니다(<code>&lt;Link&gt;</code> 클릭 및 <code>router.push</code> / <code>router.replace</code> 포함) 브라우저 백업/앞으로 상태 복원하면서도. <code>bfcacheId</code>은 주로 마이그레이션 도구입니다. 새로운 코드를 위해, 아래 per-pattern 리셋을 선호합니다.</p>
</blockquote>
<h2 id="choosing-what-to-preserve">보존하는 것을 선택</h2>
<p>Activity는 모든 컴포넌트 상태와 DOM 상태를 기본적으로 보존합니다. 보존하거나 재설정하는 것은 사람들이 UI를 사용하는 방법에 따라 다릅니다. 같은 상태 또는 정리 요구와 다른 컴포넌트에 적용 할 수 있는 그림 아래 예.</p>
<h3 id="expandable-ui-dropdowns-accordions-panels">확장 가능한 UI (dropdowns, 어코드, 패널)</h3>
<p>사용자가 멀리 이동하고 돌아갈 때, 활동은 확장 가능한 요소의 개방 / 닫힌 상태를 보존합니다.</p>
<p>이를 유지하기 위해: 확장된 섹션, FAQ 어코드, 필터 패널을 가진 사이드바. 사용자가 의도적으로 자신의 보기를 설정하고, 나머지는 작업을 재 수행을 방지합니다.</p>
<p>이 페이지를 보려면 Flash Player(무료)가 필요합니다. 이 페이지를 보려면 Flash Player(무료)가 필요합니다.</p>
<p>React state가 숨길 때 <code>useLayoutEffect</code> 정리에서 업데이트하십시오. 예를 들어, Activity가 컴포넌트를 숨길 때 이 드롭다운이 닫습니다.</p>
<pre data-lang="tsx highlight={8-10}"><code>'use client'

import { useLayoutEffect, useState } from 'react'

function SettingsDropdown() {
  const [isOpen, setIsOpen] = useState(false)

  useLayoutEffect(() =&gt; {
    return () =&gt; setIsOpen(false)
  }, [])

  return (
    &lt;div&gt;
      &lt;button onClick={() =&gt; setIsOpen((open) =&gt; !open)}&gt;Options&lt;/button&gt;
      {isOpen &amp;&amp; (
        &lt;ul&gt;
          &lt;li&gt;
            &lt;button&gt;Edit Profile&lt;/button&gt;
          &lt;/li&gt;
          &lt;li&gt;
            &lt;button&gt;Change Password&lt;/button&gt;
          &lt;/li&gt;
        &lt;/ul&gt;
      )}
    &lt;/div&gt;
  )
}</code></pre>
<p>cleanup은 <code>isOpen</code>을 활성화하기 전에 컴포넌트를 숨깁니다. 그래서 드롭다운은 user가 반환될 때 닫힙니다.</p>
<p><code>Link</code>의 <a href="#/docs/app/api-reference/components/link#onnavigate">onNavigate</a> 콜백을 사용하여 탐색 링크가 클릭되면 즉시 드롭다운을 닫을 수 있습니다.</p>
<h4 id="native-popovers">Native Popovers</h4>
<p>Native popovers는 DOM에서 열린 상태를 유지한다. 이 예에서 <code>useLayoutEffect</code> cleanup은 <a href="https://developer.mozilla.org/docs/Web/API/HTMLElement/hidePopover">hidePopover()</a>를 호출하여 Active가 컴포넌트를 숨길 때 팝업을 닫습니다.</p>
<pre data-lang="tsx highlight={9-12}"><code>'use client'

import { useId, useLayoutEffect, useRef } from 'react'

function SettingsPopover() {
  const popoverId = useId()
  const popoverRef = useRef&lt;HTMLDivElement&gt;(null)

  useLayoutEffect(() =&gt; {
    const popover = popoverRef.current
    return () =&gt; popover?.hidePopover()
  }, [])

  return (
    &lt;&gt;
      &lt;button popoverTarget={popoverId}&gt;Options&lt;/button&gt;
      &lt;div id={popoverId} ref={popoverRef} popover="auto"&gt;
        &lt;button&gt;Edit Profile&lt;/button&gt;
        &lt;button&gt;Change Password&lt;/button&gt;
      &lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>숨겨진 페이지가 DOM에 남아 있기 때문에 페이지의 하드 코딩 ID를 재사용하면 잘못된 팝업 버튼을 연결할 수 있습니다. <a href="https://react.dev/reference/react/useId">useId</a>은 각 컴포넌트 인스턴스를 고유 ID로 제공하여 자체 팝업과 관련된 버튼을 유지합니다. 라벨, <code>aria-describedby</code> 및 <code>form</code> 속성에 의해 사용되는 ID에 동일하게 적용됩니다. 별도의 형태로 없는 라디오 그룹을 위해, 각 인스턴스를 자신의 그룹 이름을 부여합니다.</p>
<h3 id="dialog-and-initialization-logic">Dialog 및 초기화 논리</h3>
<p>활동은 대화의 오픈/닫힌 상태를 보존합니다. 활동이 다시 컴포넌트를 표시할 때 React는 입력에 집중하는 것과 같은 초기화 논리를 포함하여 그 효과를 재 실행합니다.</p>
<p>이를 유지하기 위해: 사용자가 적극적으로 일하고 있는 다중 단계 마법사 또는 설정 패널. 단계 및 입력 상태를 보존하는 것은 진행 상황을 잃게됩니다.</p>
<p>재설정 할 때 : 사용자가 반환 할 때 닫히는 임시 편집 대화 상자.</p>
<p>숨기는 상태/닫힌 상태를 재설정하려면, 드롭다운 예에서 <code>useLayoutEffect</code> 정리를 사용하십시오. <a href="#/docs/app/guides/preserving-ui-state#expandable-ui-dropdowns-accordions-panels">↗ dropdown example</a></p>
<p>제어 대화 상자를 통해 렌더링 된 포털을 통해, 드롭다운 예에서, 자체 컴포넌트의 열린 상태를 재설정.</p>
<p><code>showModal()</code>로 열린 네이티브 대화 상자를 위해서는 <code>&lt;dialog&gt;</code> 요소에 대한 ref를 사용하며 <a href="https://developer.mozilla.org/docs/Web/API/HTMLDialogElement/close">close()</a>를 정리하는 동안 호출합니다. 이 기능은 컴포넌트를 숨길 때 대화 상자를 닫습니다.</p>
<pre data-lang="tsx highlight={3}"><code>useLayoutEffect(() =&gt; {
  const dialog = dialogRef.current
  return () =&gt; dialog?.close()
}, [])</code></pre>
<h4 id="controlling-a-dialog-with-the-url">URL로 대화를 제어</h4>
<p>특정 URL을 방문할 때 대화상자가 열리면 검색 매개 변수에서 state를 derive 합니다. 예를 들어, 이 대화상자는 URL이 <code>?edit=true</code>을 포함할 때 열립니다.</p>
<pre data-lang="tsx highlight={11,20-22,26-29,31,36}"><code>'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { Suspense, useEffect, useRef } from 'react'

function ProductTab() {
  const router = useRouter()

  return (
    &lt;&gt;
      &lt;button onClick={() =&gt; router.push('?edit=true')}&gt;Edit Product&lt;/button&gt;
      &lt;Suspense fallback={null}&gt;
        &lt;ProductDialog /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

function ProductDialog() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const isDialogOpen = searchParams.get('edit') === 'true'
  const inputRef = useRef&lt;HTMLInputElement&gt;(null)

  useEffect(() =&gt; {
    if (isDialogOpen) {
      inputRef.current?.focus()
    }
  }, [isDialogOpen])

  if (!isDialogOpen) return null

  return (
    &lt;dialog open&gt;
      &lt;input ref={inputRef} placeholder="Product name" /&gt;
      &lt;button onClick={() =&gt; router.replace('?', { scroll: false })}&gt;
        Close
      &lt;/button&gt;
    &lt;/dialog&gt;
  )
}</code></pre>
<p><a href="#/docs/app/api-reference/functions/use-search-params#prerendering">Suspense 경계</a> 밖에서 버튼을 계속하면 대화 상자가 검색 매개 변수를 읽는 동안 미리 렌더링 할 수 있습니다. 빈 fallback은 대화상자를 열지 않는 URL에 편집기 로딩 UI를 보여주지 않습니다. 부모가 이미 적합한 경계를 제공한다면, 이 예에서 경계를 움직입니다. <a href="#/docs/app/guides/streaming#choosing-a-fallback">↗ empty fallback</a></p>
<p><code>?edit=true</code>없이 링크를 통해 대화 상자를 닫습니다. 브라우저 뒤로 이동하고 탐색을 통해 그 역사 입력의 URL을 복원하므로 <code>?edit=true</code>과 URL로 다시 돌아갑니다.</p>
<h3 id="forms-inputs-and-state">Forms, inputs 및 state</h3>
<p>활동은 양식 입력 값 (텍스트 필드, 선택된 옵션, 체크 박스 상태), 제출 결과, 탐색 전 상태 메시지 보존.</p>
<p>이를 유지하려면: 필터가있는 검색 페이지, 사용자가 작곡 한 초안 또는 변경 된 설정 양식. 입력 상태를 보존하는 것은 사용자가 작동하지 않는 때문에 가장 큰 UX 승리 중 하나입니다.</p>
<p>재설정 할 때 : 각 방문이 신선하고, 또는 stale의 성공 / 오류 메시지가 새로운 맥락에서 혼란 될 수있는 양식을 시작해야하는 "새로운 거래"흐름.</p>
<h4 id="resetting-form-state-on-submit">제출에 대한 재설정 양식 상태</h4>
<p>사용자가 새로운 아이템을 만들 수있는 페이지를 고려하십시오. 제출 후, <code>router.push</code>은 새로운 기록으로 이동합니다. 활동이 페이지를 보존하기 때문에, 이전 이름은 양식에 여전히 표시됩니다. 이벤트 핸들러의 상태 재설정 신선한 양식을 유지:</p>
<pre data-lang='tsx highlight={13} title="app/new/page.tsx"'><code>'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function NewItemPage() {
  const [name, setName] = useState('')
  const router = useRouter()

  async function handleSubmit(e: React.SubmitEvent&lt;HTMLFormElement&gt;) {
    e.preventDefault()
    const item = await createItem({ name })
    setName('')
    router.push(\`/items/\${item.id}\`)
  }

  return (
    &lt;form onSubmit={handleSubmit}&gt;
      &lt;input value={name} onChange={(e) =&gt; setName(e.target.value)} /&gt;
      &lt;button type="submit"&gt;Create&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<h4 id="resetting-stale-status-messages">stale 상태 메시지 재설정</h4>
<p>피드백 메시지를 렌더링하기 위해 상태를 설정 한 후, 종종 신뢰할 수 있는 사용자 시작 이벤트가 없습니다.</p>
<p>사용자는 <code>next/link</code> 요소를 제어하거나 브라우저 제어를 통해 탐색 할 수 있습니다.</p>
<p>양식으로 돌아가기 stale 메시지를 보여줍니다. 이 경우 <code>useLayoutEffect</code> 정리를 사용하여 양식과 상태를 재설정 할 수 있습니다.</p>
<pre data-lang="tsx highlight={17-26}"><code>'use client'

import { useState, useRef, useLayoutEffect } from 'react'

function ContactForm() {
  const [name, setName] = useState('')
  const [status, setStatus] = useState&lt;'idle' | 'success'&gt;('idle')
  const shouldReset = useRef(false)

  async function handleSubmit(e: React.SubmitEvent&lt;HTMLFormElement&gt;) {
    e.preventDefault()
    await sendMessage({ name })
    setStatus('success')
    shouldReset.current = true
  }

  // Reset stale success message when Activity hides this component
  useLayoutEffect(() =&gt; {
    return () =&gt; {
      if (shouldReset.current) {
        shouldReset.current = false
        setStatus('idle')
        setName('')
      }
    }
  }, [])

  return (
    &lt;form onSubmit={handleSubmit}&gt;
      &lt;input value={name} onChange={(e) =&gt; setName(e.target.value)} /&gt;
      &lt;button type="submit"&gt;Send&lt;/button&gt;
      {status === 'success' &amp;&amp; &lt;p&gt;Message sent!&lt;/p&gt;}
    &lt;/form&gt;
  )
}</code></pre>
<p><code>shouldReset</code> ref는 성공적인 제출 후 만 실행을 보장합니다. 사용자가 제출하지 않고 중추적 탐색하면 입력이 보존됩니다.</p>
<p><a href="https://react.dev/reference/react/useActionState">useActionState</a>을 사용하는 경우 동일한 접근법이 적용됩니다. React docs의 리셋 상태를 참조하여 <code>RESET</code>의 흡진기를 추가하는 방법을 알아보십시오. 이 후크와 반응하는 상호 작용을 구축하기 위해 건물 대화 형 앱 가이드를 참조하십시오. <a href="https://react.dev/reference/react/useActionState#reset-state">↗ Reset state</a> <a href="#/docs/app/guides/interactive-apps">↗ 상호작용하는 앱 만들기</a></p>
<p>콜백 ref로 제어되지 않은 폼 필드를 재설정</p>
<p>제어 입력을 위해 콜백 ref는 <a href="https://developer.mozilla.org/docs/Web/API/HTMLFormElement/reset">form.reset()</a>을 호출 할 수 있습니다. Activity가 컴포넌트를 숨길 때. 이 입력을 기본 값으로 복원합니다.</p>
<pre data-lang="tsx highlight={3-5}"><code>'use client'

function resetOnHide(form: HTMLFormElement | null) {
  return () =&gt; form?.reset()
}

function ContactForm() {
  return (
    &lt;form ref={resetOnHide}&gt;
      &lt;input name="email" /&gt;
      &lt;input name="message" /&gt;
      &lt;button type="submit"&gt;Send&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>React는 콜백이 변경될 때 이전의 ref 콜백의 정리를 실행합니다. 컴포넌트 바깥 <code>resetOnHide</code>을 정의하면 안정된 유지되므로, 다시 렌더링이 예기치 않게 양식을 재설정하지 않습니다. <a href="https://react.dev/reference/react-dom/components/common#ref-callback">↗ ref callback’s cleanup</a></p>
<p><code>form.reset()</code>은 React state를 재설정하지 않습니다. 제어된 입력을 위해, 위의 예에서 <code>value</code> 또는 <code>checked</code>로 전달된 상태를 재설정합니다.</p>
<h3 id="state-updated-while-hidden">숨겨지은 동안 국가 업데이트</h3>
<p>상태는 활동이 숨겨진 페이지를 유지하면서 변경할 수 있습니다. 개발에서 Strict Mode는 숨겨진 페이지가 눈에 띄게 될 때 다시 효과를 낼 수 있습니다. 해당 클린업에 대한 무조건 리셋은 숨겨진 동안 수신된 업데이트가 될 수 있습니다. Effect Lifecycle에 대한 더 많은 것을 위해 실행되는지 추적하십시오. <a href="#/docs/app/guides/preserving-ui-state#tracking-whether-an-effect-has-run-before">↗ 효과가 실행되기 전에 추적</a></p>
<p>예를 들어, inbox는 사용자가 잎이 될 때 알림을 취소하는 효과 정리를 사용합니다. 새로운 알림이 숨겨져있는 동안 도착합니다. 청소가 다시 돌아오면 사용자가 그것을 볼 전에 새로운 알림을 삭제합니다.</p>
<p>대신 탐색 핸들러에서 이전 알림을 취소:</p>
<pre data-lang='tsx highlight={11} title="app/inbox/navigation.tsx"'><code>'use client'

import Link from 'next/link'

export function InboxNavigation({
  clearNotification,
}: {
  clearNotification: () =&gt; void
}) {
  return (
    &lt;Link href="/settings" onNavigate={clearNotification}&gt;
      Settings
    &lt;/Link&gt;
  )
}</code></pre>
<p>이 링크로 나선을 우회할 때 알림을 지우십시오. 브라우저 컨트롤 및 기타 링크를 커버하기 위해 공유 레이아웃에서 경로 변경을 관찰하고 페이지를 위한 알림을 지우십시오. <a href="#/docs/app/api-reference/functions/use-pathname#do-something-in-response-to-a-route-change">↗ observe route changes from a shared layout</a></p>
<h2 id="state-and-authentication">국가 및 인증</h2>
<p>Activity는 인증 변경을 포함하여 네비게이션의 로컬 컴포넌트 상태(<code>useState</code>, DOM 입력 값)을 보존합니다. 이것은 표준 React 동작: props changing (such as receive a new user) 트리거는 재 렌더링을 트리거하지만 기존 상태를 재설정하지 않습니다. 한 사용자에 의해 구성 된 초안은 다른 것으로 볼 수 없습니다.</p>
<p>로그아웃 흐름을 위해 <code>window.location.href</code> 대신 <code>router.push</code> 트리거를 사용하여 모든 클라이언트 측 상태를 명확하게 전체 페이지 리로드를 트리거합니다.</p>
<p>사용자가 전체 재로드없이 변경할 때 양식을 재설정하려면 사용자 ID로 키하십시오. React는 로그인 또는 아웃 할 때 각 정체성을 위해 새로운 양식을 만듭니다.</p>
<pre data-lang="tsx"><code>'use client'

import { useState } from 'react'

function UserScopedForm({ userId }: { userId: string | null }) {
  return &lt;DraftForm key={userId} /&gt;
}

function DraftForm() {
  const [draft, setDraft] = useState('')

  return &lt;textarea value={draft} onChange={(e) =&gt; setDraft(e.target.value)} /&gt;
}</code></pre>
<h2 id="global-styles">글로벌 스타일</h2>
<p>페이지 수준 스타일 (CSS 변수, z-index, global class)는 유효성분이 검색된 페이지에 영향을 줄 수 있습니다. 숨겨지은 페이지의 악센트 색상이나 z-index overrides가 눈에 띄는 페이지에 누출되지 않도록 할 수 있습니다.</p>
<p>stylesheet의 <code>media</code> 속성을 토글로 콜백 ref를 사용하십시오:</p>
<pre data-lang="tsx"><code>&lt;style
  ref={(style) =&gt; {
    if (style) style.media = '' // Enable when visible
    return () =&gt; {
      if (style) style.media = 'not all' // Disable when hidden
    }
  }}
&gt;
  {\`:root { --page-accent: blue; }\`}
&lt;/style&gt;</code></pre>
<p>또는 여러 스타일 요소 또는 더 복잡한 정리를 관리 할 때 <code>useLayoutEffect</code>을 사용하십시오.</p>
<pre data-lang="tsx"><code>'use client'

import { useLayoutEffect, useRef } from 'react'

function PageWithStyles() {
  const styleRef = useRef&lt;HTMLStyleElement&gt;(null)

  useLayoutEffect(() =&gt; {
    if (styleRef.current) styleRef.current.media = ''
    return () =&gt; {
      if (styleRef.current) styleRef.current.media = 'not all'
    }
  }, [])

  return &lt;style ref={styleRef}&gt;{\`:root { --page-accent: blue; }\`}&lt;/style&gt;
}</code></pre>
<p>Activity가 컴포넌트을 숨길 때, 정리 세트 <code>media="not all"</code>, 스타일 시트를 비활성화합니다. 다시 볼 때, 효과 재 실행 및 <code>media</code>를 재설정하여 활성화하십시오.</p>
<h3 id="the-has-selector"><code>:has</code> 선택기</h3>
<p><a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has">:root:has(...)</a> 규칙은 선택자에 따라 스타일을 적용합니다. 선택한 요소와 일치한 요소는 관계에 대해 알고 있습니다. 유효 CSS이지만 React의 데이터 흐름과 관련된 컴포넌트에 대한 우회가됩니다.</p>
<p>글로벌 상태의 경우 React가 소유한 <code>data-*</code> 속성을 선호합니다.</p>
<pre data-lang="tsx"><code>&lt;html data-modal-open={modalOpen ? "true" : undefined}&gt;</code></pre>
<pre data-lang="css"><code>html[data-modal-open='true'] {
  overflow: hidden;
}</code></pre>
<p>컴포넌트 내에서 로컬 부모 / children 스타일링에 대한 <code>:has()</code>를 예약하십시오.</p>
<pre data-lang="css"><code>.card:has(img) {
  padding-top: 0;
}</code></pre>
<p>이것은 React data-flow 또는 Next.js 관심사만 아닙니다. Broad <code>:has()</code> selectors는 실제 성능의 Bottleneck입니다. MDN의 <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has#performance_considerations">성능 고려사항</a>을 참조하십시오.</p>
<blockquote>
<p>알아 두기</p>
<p>숨겨진 컴포넌트 자체가 글로벌 <code>:has</code> 규칙을 정의하면 컴포넌트의 다른 스타일과 함께 비활성화 된 섹션에서 토글.</p>
</blockquote>
<h2 id="testing">테스트</h2>
<p>숨겨진 활동 내용에는 <code>display: none</code>이 있지만 문서에 남아 있습니다. 이 두 가지는 캐시 컴포넌트에 의해 보존 및 <code>&lt;Activity&gt;</code>로 숨겨지는 내용에 적용됩니다. Playwright, Cypress, 또는 Puppeteer와 같은 도구로 엔드 투 엔드 테스트에 영향을 미칩니다.</p>
<ul>
<li>DOM 쿼리는 숨겨진 요소를 찾을 수 있습니다. 선택자는 가시성에 관계없이 요소와 일치 할 수 있습니다.</li>
<li>숨겨진 요소와 상호 작용은 실패하거나 시간이 지남에 따라. 대부분의 도구는 상호 작용하기 전에 볼 수 있기를 기다리지 만 대기는 눈에 보이는 숨겨진 요소와 일치하는 쿼리를 좁은하지 않습니다. Playwright는 엄격한 모드 위반으로 이것을보고합니다.</li>
<li>응답은 숨겨진 콘텐츠를 일치 할 수 있습니다. asserting 원소가 존재 할 때 가시성을 명시해야 합니다.</li>
</ul>
<h3 id="use-visibility-aware-selectors">가시성-aware selectors 사용</h3>
<p>접근가능성 트리를 쿼리하는 Prefer Locors, 숨겨진 요소를 나타낸, 또는 필터 일치를 필터링하기 전에 그들에 행동하기 전에. Playwright에서, <code>getByRole</code> 쿼리는 기본적으로 숨겨진 요소를 제외:</p>
<pre data-lang="ts"><code>// Good - getByRole excludes hidden elements by default
await page.getByRole('button', { name: 'Submit' }).click()
await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com')</code></pre>
<p><code>getByLabel</code>, <code>getByPlaceholder</code> 및 <code>.locator()</code>를 포함한 다른 위치는 숨겨진 요소를 일치 할 수 있습니다. 명시적으로 가시성 필터링 :</p>
<pre data-lang="ts"><code>// Filter by visibility explicitly
await page
  .getByLabel('Email')
  .filter({ visible: true })
  .fill('test@example.com')
await page.getByPlaceholder('Search...').filter({ visible: true }).fill('query')
await page.locator('.product-card').filter({ visible: true }).first().click()
await page
  .locator('[data-testid="timer"]')
  .filter({ visible: true })
  .textContent()

// Avoid - may match hidden elements in Activity boundaries
await page.getByLabel('Email').fill('test@example.com')
await page.locator('.product-card').first().click()</code></pre>
<p><code>getByRole</code>은 활동에 견고하며, 탭 네비게이션, 협정 및 DOM에 숨겨진 콘텐츠를 유지하는 다른 패턴을 탭합니다. 그것은 숨겨진 요소를 제외하는 접근성 트리를 쿼리합니다. 어떤 위치가 숨겨진 요소가 테스트 도구와 버전 사이에 따라 달라집니다. 따라서 도구의 문서를 찾아보고 테스트 돕기로 확인합니다.</p>
<h2 id="using-activity-in-your-components">당신의 성분에 있는 활동 사용하기</h2>
<p>Cache 컴포넌트는 경로 수준에서 자동으로 활동을 사용하지만, 당신은 또한 자신의 컴포넌트에서 <code>&lt;Activity&gt;</code>을 직접 사용할 수 있습니다. 이것은 탭, 확장 패널 또는 콘텐츠를 숨길 원하는 모든 UI에 유용합니다.</p>
<h3 id="prerendering-hidden-content">숨겨진 콘텐츠</h3>
<p>활동은 사용자가 아직 본 적이 없다는 내용을 미리 정의 할 수 있습니다. 숨겨지은 경계는 더 낮은 우선 순위에서 렌더링합니다. Suspense와 결합하면 사용자가 다음을 볼 가능성이있는 콘텐츠를 미리 표시 할 수 있습니다.</p>
<p>서버 컴포넌트는 즉시 데이터를 태깅하고 클라이언트 컴포넌트에 대한 약속을 전달할 수 있습니다. 클라이언트 컴포넌트는 사용자 요청이 될 때까지 콘텐츠를 숨기려면 활성을 사용하고 <code>use()</code>는 렌더링 할 때 약속을 해결합니다.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { Suspense } from 'react'
import { ExpandableComments } from './expandable-comments'

async function getCommentsData() {
  return db.comments.findMany()
}

export default function Page() {
  const commentsPromise = getCommentsData()

  return (
    &lt;article&gt;
      &lt;h1&gt;Post Title&lt;/h1&gt;
      &lt;p&gt;Main content visible immediately...&lt;/p&gt;

      &lt;ExpandableComments commentsPromise={commentsPromise} /&gt;
    &lt;/article&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/expandable-comments.tsx"'><code>'use client'

import { Activity, Suspense, useState, use } from 'react'

type Comment = { id: string; text: string; author: string }

export function ExpandableComments({
  commentsPromise,
}: {
  commentsPromise: Promise&lt;Comment[]&gt;
}) {
  const [expanded, setExpanded] = useState(false)

  return (
    &lt;&gt;
      &lt;button onClick={() =&gt; setExpanded((e) =&gt; !e)}&gt;
        {expanded ? 'Hide Comments' : 'Show Comments'}
      &lt;/button&gt;

      &lt;Activity mode={expanded ? 'visible' : 'hidden'}&gt;
        &lt;Suspense fallback={&lt;CommentsSkeleton /&gt;}&gt;
          &lt;Comments commentsPromise={commentsPromise} /&gt;
        &lt;/Suspense&gt;
      &lt;/Activity&gt;
    &lt;/&gt;
  )
}

function Comments({
  commentsPromise,
}: {
  commentsPromise: Promise&lt;Comment[]&gt;
}) {
  const comments = use(commentsPromise)
  return (
    &lt;ul&gt;
      {comments.map((c) =&gt; (
        &lt;li key={c.id}&gt;{c.text}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

function CommentsSkeleton() {
  return &lt;div&gt;Loading comments...&lt;/div&gt;
}</code></pre>
<p>Server Component는 즉시 fetching 의견을 시작하고 <code>ExpandableComments</code>에 대한 약속을 전달합니다. 활동은 더 낮은 우선 순위에서 숨겨진 콘텐츠를 렌더링합니다. 사용자가 "Show Comments"를 클릭하면, 이 댓글은 즉시 데이터가 준비되면 나타납니다. 그렇지 않으면, Suspense는 <code>CommentsSkeleton</code>를 요청이 완료 될 때까지 보여줍니다.</p>
<h3 id="effect-and-media-cleanup">효과와 미디어 정리</h3>
<p>활동이 콘텐츠를 숨길 때 React는 노드에 영향을 미치는 영향 정리 기능을 실행합니다. 즉, 타이머, 구독 및 미디어 재생 일시 중지가 적절한 정리가 있으면 자동으로 나타납니다.</p>
<pre data-lang="tsx"><code>'use client'

import { useEffect, useState } from 'react'

function LiveTimer() {
  const [count, setCount] = useState(0)

  useEffect(() =&gt; {
    const id = setInterval(() =&gt; setCount((c) =&gt; c + 1), 1000)
    return () =&gt; clearInterval(id) // Pauses when hidden
  }, [])

  return &lt;p&gt;Count: {count}&lt;/p&gt;
}</code></pre>
<p><code>&lt;video&gt;</code> 및 <code>&lt;audio&gt;</code>와 같은 미디어 요소에 대해서는 <code>display: none</code>는 재생을 멈추지 않습니다. <code>useLayoutEffect</code>과의 명시적 정리를 추가하십시오.</p>
<pre data-lang="tsx"><code>'use client'

import { useLayoutEffect, useRef } from 'react'

function VideoPlayer({ src }: { src: string }) {
  const videoRef = useRef&lt;HTMLVideoElement&gt;(null)

  useLayoutEffect(() =&gt; {
    const video = videoRef.current
    return () =&gt; {
      video?.pause() // Pauses when hidden, preserves playback position
    }
  }, [])

  return &lt;video ref={videoRef} src={src} controls /&gt;
}</code></pre>
<p>컴포넌트가 다시 볼 때, 효과 재 실행 및 재생 위치는 DOM 노드가 제거되지 않았기 때문에 보존됩니다.</p>
<p>제거하거나 DOM 속성을 변경하면, 효과 설정에서 복원하십시오. 예를 들어, 다음 효과는 비디오의 미디어 리소스를 공개하고 표시 할 때 소스를 복원합니다. <code>VideoPlayer</code>의 효과는 위쪽으로 대체합니다.</p>
<pre data-lang="tsx highlight={4,7-8}"><code>useLayoutEffect(() =&gt; {
  const video = videoRef.current
  if (!video) return
  video.src = src
  return () =&gt; {
    video.pause()
    video.removeAttribute('src')
    video.load()
  }
}, [src])</code></pre>
<p>소스를 떨어뜨리고 재생 위치를 재설정합니다. 재생을 중지 할 필요가 있다면, 보존하기 위해 <code>pause()</code> 예제를 사용하십시오.</p>
<h3 id="tracking-whether-an-effect-has-run-before">효과가 실행되기 전에 추적</h3>
<p>효과는 모든 숨길 수 있는 전환에 실행, 뿐만 아니라 초기 산. ref는 효력이 전에 실행되는지 기록할 수 있습니다:</p>
<pre data-lang="tsx"><code>'use client'

import { useEffect, useRef } from 'react'

function TrackedComponent() {
  const hasRunRef = useRef(false)

  useEffect(() =&gt; {
    if (!hasRunRef.current) {
      hasRunRef.current = true
      console.log('Effect ran for the first time')
    } else {
      console.log('Effect ran again')
    }
  }, [])

  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p>숨막히는/쇼 주기의 맞은편에 굴러. 개발에서, Strict 형태는 여분 설치 및 정리 주기를 실행합니다, 그래서 <code>else</code> 분지는 또한 처음 산에 달릴 수 있습니다. 이 기록은 전에 실행되는 영향, 항법이 발생하지 않는지. 설정 및 반복에 안전한 정리를 만드십시오. <a href="https://react.dev/reference/react/StrictMode#fixing-bugs-found-by-re-running-effects-in-development">↗ Strict Mode runs an extra setup and cleanup cycle</a></p>
<h2 id="examples">예제</h2>
<p><a href="https://react-activity-patterns.labs.vercel.dev">Activity Patterns Demo</a> (<a href="https://github.com/nextjs/react-activity-patterns">source</a>)는 Cache 컴포넌트와 세 가지 경로로 Next.js 앱입니다. 동작에 대한 상태 보존을 볼 수 있습니다.</p>
<ul>
<li>Data - 분류 테이블 및 선택 가능한 목록은 탐색을 통해 상태를 유지하고, 배경에 미리 렌더링하는 리뷰 섹션</li>
<li>Forms - DOM state (<code>&lt;details&gt;</code>, 체크 박스, 텍스트 입력)와 필터 패널은 persists, <code>useLayoutEffect</code> 정리를 사용하여 제출 한 뉴스 레터 양식을 재설정합니다.</li>
<li>Side Effects - 당신이 돌아갈 때 멀리 이동하고 이력서를 일시 중지 할 때, 그리고 재생 위치 보존과 자동 일시 정지 비디오 플레이어</li>
</ul>
<h2 id="related">관련 문서</h2>
<p>Cache 컴포넌트 및 보존 UI 상태에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/getting-started/caching">캐싱</a> — 데이터와 UI를 캐시합니다.</li>
<li>Cache 컴포넌트 마이그레이션: Next.js에서 Cache 구성에 경로 세그먼트 구성에서 마이그레이션하는 방법을 알아. <a href="#/docs/app/guides/migrating-to-cache-components">↗ 캐시 컴포넌트로 이전</a></li>
</ul>
`,
  en: `<blockquote>
<p><strong>Good to know:</strong></p>
<p>This guide assumes <a href="#/docs/app/getting-started/caching">Cache Components</a> is enabled. Enable it by setting <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents: true</code></a> in your Next config file.</p>
</blockquote>
<p>Before Cache Components, preserving page-level state across navigations required workarounds like hoisting state to a <a href="#/docs/app/getting-started/layouts-and-pages#nesting-layouts">shared layout</a> or using an external store. With Cache Components, Next.js preserves state and DOM out of the box.</p>
<p>Instead of unmounting pages on navigation, Next.js hides them using React's <a href="https://react.dev/reference/react/Activity"><code>&lt;Activity&gt;</code></a> component. Activity keeps the DOM in the document (hidden with <code>display: none</code>), so both React state and DOM state are preserved: form drafts, scroll positions, expanded <code>&lt;details&gt;</code> elements, video playback progress, and more.</p>
<p>Next.js preserves up to 3 routes. Beyond that, the oldest route is evicted and will re-render fresh.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Use <a href="#/docs/app/api-reference/functions/use-router#bfcacheid"><code>useRouter().bfcacheId</code></a> as a <a href="https://react.dev/learn/preserving-and-resetting-state#option-2-resetting-state-with-a-key">React <code>key</code></a>: a single <code>&lt;Fragment key={bfcacheId}&gt;</code> resets an entire subtree on push or replace navigations (including <code>&lt;Link&gt;</code> clicks and <code>router.push</code> / <code>router.replace</code>) while still restoring state on browser back/forward. <code>bfcacheId</code> is mainly a migration tool. For new code, prefer the per-pattern resets below.</p>
</blockquote>
<h2 id="choosing-what-to-preserve">Choosing what to preserve</h2>
<p>Activity preserves all component state and DOM state by default. Whether to preserve or reset a piece of state depends on how people use the UI. The examples below illustrate patterns you can apply to other components with the same state or cleanup needs.</p>
<h3 id="expandable-ui-dropdowns-accordions-panels">Expandable UI (dropdowns, accordions, panels)</h3>
<p>When a user navigates away and returns, Activity preserves the open/closed state of expandable elements.</p>
<p><strong>When to keep it:</strong> A sidebar with expanded sections, a FAQ accordion, or a filters panel. The user set up their view intentionally, and restoring it avoids re-doing that work.</p>
<p><strong>When to reset it:</strong> A dropdown menu or popover triggered by a button click. These are transient interactions, not persistent view state. Returning to a page with a dropdown already open is not user friendly.</p>
<p>When React state should reset on hide, update it in a <code>useLayoutEffect</code> cleanup. For example, this dropdown closes when Activity hides the component:</p>
<pre data-lang="tsx highlight={8-10}"><code>'use client'

import { useLayoutEffect, useState } from 'react'

function SettingsDropdown() {
  const [isOpen, setIsOpen] = useState(false)

  useLayoutEffect(() =&gt; {
    return () =&gt; setIsOpen(false)
  }, [])

  return (
    &lt;div&gt;
      &lt;button onClick={() =&gt; setIsOpen((open) =&gt; !open)}&gt;Options&lt;/button&gt;
      {isOpen &amp;&amp; (
        &lt;ul&gt;
          &lt;li&gt;
            &lt;button&gt;Edit Profile&lt;/button&gt;
          &lt;/li&gt;
          &lt;li&gt;
            &lt;button&gt;Change Password&lt;/button&gt;
          &lt;/li&gt;
        &lt;/ul&gt;
      )}
    &lt;/div&gt;
  )
}</code></pre>
<p>The cleanup resets <code>isOpen</code> before Activity hides the component, so the dropdown is closed when the user returns.</p>
<p>You can also use <code>Link</code>'s <a href="#/docs/app/api-reference/components/link#onnavigate"><code>onNavigate</code></a> callback to close dropdowns immediately when a navigation link is clicked.</p>
<h4 id="native-popovers">Native popovers</h4>
<p>Native popovers keep their open state in the DOM. In this example, a <code>useLayoutEffect</code> cleanup calls <a href="https://developer.mozilla.org/docs/Web/API/HTMLElement/hidePopover"><code>hidePopover()</code></a> to close the popover when Activity hides the component.</p>
<pre data-lang="tsx highlight={9-12}"><code>'use client'

import { useId, useLayoutEffect, useRef } from 'react'

function SettingsPopover() {
  const popoverId = useId()
  const popoverRef = useRef&lt;HTMLDivElement&gt;(null)

  useLayoutEffect(() =&gt; {
    const popover = popoverRef.current
    return () =&gt; popover?.hidePopover()
  }, [])

  return (
    &lt;&gt;
      &lt;button popoverTarget={popoverId}&gt;Options&lt;/button&gt;
      &lt;div id={popoverId} ref={popoverRef} popover="auto"&gt;
        &lt;button&gt;Edit Profile&lt;/button&gt;
        &lt;button&gt;Change Password&lt;/button&gt;
      &lt;/div&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>Because hidden pages remain in the DOM, reusing a hard-coded ID across pages can associate a button with the wrong popover. <a href="https://react.dev/reference/react/useId"><code>useId</code></a> gives each component instance a unique ID, keeping the button associated with its own popover. The same applies to IDs used by labels, <code>aria-describedby</code>, and the <code>form</code> attribute. For radio groups without separate forms, give each instance its own group name.</p>
<h3 id="dialog-and-initialization-logic">Dialog and initialization logic</h3>
<p>Activity preserves a dialog's open/closed state. When Activity shows the component again, React re-runs its Effects, including initialization logic such as focusing an input.</p>
<p><strong>When to keep it:</strong> A multi-step wizard or a settings panel that the user was actively working in. Preserving the step and input state avoids losing progress.</p>
<p><strong>When to reset it:</strong> A temporary edit dialog that should be closed when the user returns.</p>
<p>To reset the open/closed state on hide, use a <code>useLayoutEffect</code> cleanup as in the <a href="#/docs/app/guides/preserving-ui-state#expandable-ui-dropdowns-accordions-panels">dropdown example</a>.</p>
<p>For controlled dialogs rendered through a portal, reset the open state in the component that owns it, as in the dropdown example.</p>
<p>For native dialogs opened with <code>showModal()</code>, use a ref to the <code>&lt;dialog&gt;</code> element and call <a href="https://developer.mozilla.org/docs/Web/API/HTMLDialogElement/close"><code>close()</code></a> during cleanup. This closes the dialog when Activity hides the component.</p>
<pre data-lang="tsx highlight={3}"><code>useLayoutEffect(() =&gt; {
  const dialog = dialogRef.current
  return () =&gt; dialog?.close()
}, [])</code></pre>
<h4 id="controlling-a-dialog-with-the-url">Controlling a dialog with the URL</h4>
<p>If a dialog should open when visiting a particular URL, derive its state from a search parameter. For example, this dialog opens when the URL includes <code>?edit=true</code>:</p>
<pre data-lang="tsx highlight={11,20-22,26-29,31,36}"><code>'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { Suspense, useEffect, useRef } from 'react'

function ProductTab() {
  const router = useRouter()

  return (
    &lt;&gt;
      &lt;button onClick={() =&gt; router.push('?edit=true')}&gt;Edit Product&lt;/button&gt;
      &lt;Suspense fallback={null}&gt;
        &lt;ProductDialog /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

function ProductDialog() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const isDialogOpen = searchParams.get('edit') === 'true'
  const inputRef = useRef&lt;HTMLInputElement&gt;(null)

  useEffect(() =&gt; {
    if (isDialogOpen) {
      inputRef.current?.focus()
    }
  }, [isDialogOpen])

  if (!isDialogOpen) return null

  return (
    &lt;dialog open&gt;
      &lt;input ref={inputRef} placeholder="Product name" /&gt;
      &lt;button onClick={() =&gt; router.replace('?', { scroll: false })}&gt;
        Close
      &lt;/button&gt;
    &lt;/dialog&gt;
  )
}</code></pre>
<p>Keeping the button outside the <a href="#/docs/app/api-reference/functions/use-search-params#prerendering"><code>Suspense</code> boundary</a> lets it prerender while the dialog reads search parameters. The <a href="#/docs/app/guides/streaming#choosing-a-fallback">empty fallback</a> avoids showing editor loading UI on URLs that don't open the dialog. If a parent already provides a suitable boundary, omit the boundary in this example.</p>
<p>Returning through a link without <code>?edit=true</code> closes the dialog. Browser back and forward navigation restore the URL for that history entry, so returning to a URL with <code>?edit=true</code> opens it again.</p>
<h3 id="forms-inputs-and-state">Forms, inputs, and state</h3>
<p>Activity preserves form input values (text fields, selected options, checkbox states), submission results, and status messages across navigations.</p>
<p><strong>When to keep it:</strong> A search page with filters, a draft the user was composing, or a settings form with unsaved changes. Preserving input state is one of the biggest UX wins because the user doesn't lose work.</p>
<p><strong>When to reset it:</strong> A "new transaction" flow where each visit should start fresh, or a form where stale success/error messages would be confusing in a new context.</p>
<h4 id="resetting-form-state-on-submit">Resetting form state on submit</h4>
<p>Consider a page where the user creates a new item. After submitting, <code>router.push</code> navigates to the new record. Since Activity preserves the page, navigating back shows the previous name still in the form. Reset state in the event handler to keep the form fresh:</p>
<pre data-lang='tsx highlight={13} title="app/new/page.tsx"'><code>'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function NewItemPage() {
  const [name, setName] = useState('')
  const router = useRouter()

  async function handleSubmit(e: React.SubmitEvent&lt;HTMLFormElement&gt;) {
    e.preventDefault()
    const item = await createItem({ name })
    setName('')
    router.push(\`/items/\${item.id}\`)
  }

  return (
    &lt;form onSubmit={handleSubmit}&gt;
      &lt;input value={name} onChange={(e) =&gt; setName(e.target.value)} /&gt;
      &lt;button type="submit"&gt;Create&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<h4 id="resetting-stale-status-messages">Resetting stale status messages</h4>
<p>If after submitting you set a status into state to render a feedback message, there's often not a reliable user-initiated event to clear it.</p>
<p>The user might navigate via <code>next/link</code> elements out of your control, or via browser controls.</p>
<p>Navigating back to the form shows a stale message. In this case, you may use a <code>useLayoutEffect</code> cleanup to reset the form and state:</p>
<pre data-lang="tsx highlight={17-26}"><code>'use client'

import { useState, useRef, useLayoutEffect } from 'react'

function ContactForm() {
  const [name, setName] = useState('')
  const [status, setStatus] = useState&lt;'idle' | 'success'&gt;('idle')
  const shouldReset = useRef(false)

  async function handleSubmit(e: React.SubmitEvent&lt;HTMLFormElement&gt;) {
    e.preventDefault()
    await sendMessage({ name })
    setStatus('success')
    shouldReset.current = true
  }

  // Reset stale success message when Activity hides this component
  useLayoutEffect(() =&gt; {
    return () =&gt; {
      if (shouldReset.current) {
        shouldReset.current = false
        setStatus('idle')
        setName('')
      }
    }
  }, [])

  return (
    &lt;form onSubmit={handleSubmit}&gt;
      &lt;input value={name} onChange={(e) =&gt; setName(e.target.value)} /&gt;
      &lt;button type="submit"&gt;Send&lt;/button&gt;
      {status === 'success' &amp;&amp; &lt;p&gt;Message sent!&lt;/p&gt;}
    &lt;/form&gt;
  )
}</code></pre>
<p>The <code>shouldReset</code> ref ensures the cleanup only runs after a successful submission. If the user navigates away mid-draft without submitting, their input is preserved.</p>
<p>If you use <a href="https://react.dev/reference/react/useActionState"><code>useActionState</code></a>, the same approach applies. See <a href="https://react.dev/reference/react/useActionState#reset-state">Reset state</a> in the React docs for how to add a <code>RESET</code> action to your reducer. For more on building responsive interactions with these hooks, see the <a href="#/docs/app/guides/interactive-apps">Building interactive apps</a> guide.</p>
<p><strong>Resetting uncontrolled form fields with a callback ref</strong></p>
<p>For uncontrolled inputs, a callback ref can call <a href="https://developer.mozilla.org/docs/Web/API/HTMLFormElement/reset"><code>form.reset()</code></a> when Activity hides the component. This restores the inputs to their default values:</p>
<pre data-lang="tsx highlight={3-5}"><code>'use client'

function resetOnHide(form: HTMLFormElement | null) {
  return () =&gt; form?.reset()
}

function ContactForm() {
  return (
    &lt;form ref={resetOnHide}&gt;
      &lt;input name="email" /&gt;
      &lt;input name="message" /&gt;
      &lt;button type="submit"&gt;Send&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>React runs the previous <a href="https://react.dev/reference/react-dom/components/common#ref-callback">ref callback’s cleanup</a> when the callback changes. Defining <code>resetOnHide</code> outside the component keeps it stable, so a re-render does not unexpectedly reset the form.</p>
<p><code>form.reset()</code> does not reset React state. For controlled inputs, reset the state passed to <code>value</code> or <code>checked</code>, as in the examples above.</p>
<h3 id="state-updated-while-hidden">State updated while hidden</h3>
<p>State can change while Activity keeps a page hidden. In development, Strict Mode can run Effect cleanup again when a hidden page becomes visible. An unconditional reset in that cleanup can discard updates received while hidden. See <a href="#/docs/app/guides/preserving-ui-state#tracking-whether-an-effect-has-run-before">Tracking whether an Effect has run before</a> for more on the Effect lifecycle.</p>
<p>For example, an inbox uses Effect cleanup to clear its notification when the user leaves. A new notification arrives while the inbox is hidden. If cleanup runs again on return, it clears the new notification before the user sees it.</p>
<p>Clear the previous notification from the navigation handler instead:</p>
<pre data-lang='tsx highlight={11} title="app/inbox/navigation.tsx"'><code>'use client'

import Link from 'next/link'

export function InboxNavigation({
  clearNotification,
}: {
  clearNotification: () =&gt; void
}) {
  return (
    &lt;Link href="/settings" onNavigate={clearNotification}&gt;
      Settings
    &lt;/Link&gt;
  )
}</code></pre>
<p>This clears the notification when navigating through this link. To cover browser controls and other links, <a href="#/docs/app/api-reference/functions/use-pathname#do-something-in-response-to-a-route-change">observe route changes from a shared layout</a> and clear the notification for the page being left.</p>
<h2 id="state-and-authentication">State and authentication</h2>
<p>Activity preserves local component state (<code>useState</code>, DOM input values) across navigations, including authentication changes. This is standard React behavior: props changing (such as receiving a new user) triggers a re-render but does not reset existing state. A draft composed by one user shouldn't be visible to another.</p>
<p>For logout flows, using <code>window.location.href</code> instead of <code>router.push</code> triggers a full page reload, clearing all client-side state.</p>
<p>To reset a form when the user changes without a full reload, key it by user ID. React creates a new form for each identity, including when signing in or out.</p>
<pre data-lang="tsx"><code>'use client'

import { useState } from 'react'

function UserScopedForm({ userId }: { userId: string | null }) {
  return &lt;DraftForm key={userId} /&gt;
}

function DraftForm() {
  const [draft, setDraft] = useState('')

  return &lt;textarea value={draft} onChange={(e) =&gt; setDraft(e.target.value)} /&gt;
}</code></pre>
<h2 id="global-styles">Global styles</h2>
<p>Page-level styles (CSS variables, z-index, global classes) can affect visible pages when the originating component is hidden by Activity. You likely want to disable them when hidden: a hidden page's accent color or z-index overrides shouldn't leak into the visible page.</p>
<p>Use a callback ref to toggle the stylesheet's <code>media</code> attribute:</p>
<pre data-lang="tsx"><code>&lt;style
  ref={(style) =&gt; {
    if (style) style.media = '' // Enable when visible
    return () =&gt; {
      if (style) style.media = 'not all' // Disable when hidden
    }
  }}
&gt;
  {\`:root { --page-accent: blue; }\`}
&lt;/style&gt;</code></pre>
<p>Or use <code>useLayoutEffect</code> when managing multiple style elements or more complex cleanup:</p>
<pre data-lang="tsx"><code>'use client'

import { useLayoutEffect, useRef } from 'react'

function PageWithStyles() {
  const styleRef = useRef&lt;HTMLStyleElement&gt;(null)

  useLayoutEffect(() =&gt; {
    if (styleRef.current) styleRef.current.media = ''
    return () =&gt; {
      if (styleRef.current) styleRef.current.media = 'not all'
    }
  }, [])

  return &lt;style ref={styleRef}&gt;{\`:root { --page-accent: blue; }\`}&lt;/style&gt;
}</code></pre>
<p>When Activity hides the component, the cleanup sets <code>media="not all"</code>, which disables the stylesheet. When visible again, the Effect re-runs and resets <code>media</code> to enable it.</p>
<h3 id="the-has-selector">The <code>:has</code> selector</h3>
<p>A <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has"><code>:root:has(...)</code></a> rule applies styles based on its selector. Neither the selected element nor the matched element knows about the relationship. It's valid CSS, but it bypasses React's data flow and couples unrelated components.</p>
<p>For global state, prefer a <code>data-*</code> attribute that React owns:</p>
<pre data-lang="tsx"><code>&lt;html data-modal-open={modalOpen ? "true" : undefined}&gt;</code></pre>
<pre data-lang="css"><code>html[data-modal-open='true'] {
  overflow: hidden;
}</code></pre>
<p>Reserve <code>:has()</code> for local parent/child styling within a component:</p>
<pre data-lang="css"><code>.card:has(img) {
  padding-top: 0;
}</code></pre>
<p>This isn't only a React data-flow or Next.js concern. Broad <code>:has()</code> selectors are a real performance bottleneck. See <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has#performance_considerations">Performance considerations</a> on MDN.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If the hidden component itself defines the global <code>:has</code> rule, the toggle from the section above disables it along with the component's other styles.</p>
</blockquote>
<h2 id="testing">Testing</h2>
<p>Hidden Activity content has <code>display: none</code> but remains in the document. This applies both to routes preserved by Cache Components and to content you hide with <code>&lt;Activity&gt;</code> directly. It affects end-to-end testing with tools like Playwright, Cypress, or Puppeteer:</p>
<ul>
<li><strong>DOM queries can find hidden elements.</strong> Selectors may match elements regardless of visibility.</li>
<li><strong>Interactions with hidden elements fail or time out.</strong> Most tools wait for an element to become visible before interacting, but waiting doesn't narrow a query that matches both a visible and a hidden element. Playwright reports this as a strict mode violation.</li>
<li><strong>Assertions may match hidden content.</strong> Be explicit about visibility when asserting element presence.</li>
</ul>
<h3 id="use-visibility-aware-selectors">Use visibility-aware selectors</h3>
<p>Prefer locators that query the accessibility tree, which leaves out hidden elements, or filter matches by visibility before acting on them. In Playwright, <code>getByRole</code> queries exclude hidden elements by default:</p>
<pre data-lang="ts"><code>// Good - getByRole excludes hidden elements by default
await page.getByRole('button', { name: 'Submit' }).click()
await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com')</code></pre>
<p>Other locators, including <code>getByLabel</code>, <code>getByPlaceholder</code>, and <code>.locator()</code>, can match hidden elements. Filter them by visibility explicitly:</p>
<pre data-lang="ts"><code>// Filter by visibility explicitly
await page
  .getByLabel('Email')
  .filter({ visible: true })
  .fill('test@example.com')
await page.getByPlaceholder('Search...').filter({ visible: true }).fill('query')
await page.locator('.product-card').filter({ visible: true }).first().click()
await page
  .locator('[data-testid="timer"]')
  .filter({ visible: true })
  .textContent()

// Avoid - may match hidden elements in Activity boundaries
await page.getByLabel('Email').fill('test@example.com')
await page.locator('.product-card').first().click()</code></pre>
<p><code>getByRole</code> is robust to Activity, tabbed navigation, accordions, and any other pattern that keeps hidden content in the DOM. It queries the accessibility tree, which excludes hidden elements. Which locators match hidden elements varies between testing tools and their versions, so check your tool's documentation for its locators and test helpers to confirm.</p>
<h2 id="using-activity-in-your-components">Using Activity in your components</h2>
<p>Cache Components uses Activity automatically at the route level, but you can also use <code>&lt;Activity&gt;</code> directly in your own components. This is useful for tabs, expandable panels, or any UI where you want to hide content without unmounting it.</p>
<h3 id="prerendering-hidden-content">Prerendering hidden content</h3>
<p>Activity can prerender content the user hasn't seen yet. Hidden boundaries render at lower priority. Combined with Suspense, this lets you prefetch data for content the user is likely to view next.</p>
<p>A Server Component can start fetching data immediately and pass the promise to a client component. The client component uses Activity to hide the content until the user requests it, and <code>use()</code> to resolve the promise when rendering:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { Suspense } from 'react'
import { ExpandableComments } from './expandable-comments'

async function getCommentsData() {
  return db.comments.findMany()
}

export default function Page() {
  const commentsPromise = getCommentsData()

  return (
    &lt;article&gt;
      &lt;h1&gt;Post Title&lt;/h1&gt;
      &lt;p&gt;Main content visible immediately...&lt;/p&gt;

      &lt;ExpandableComments commentsPromise={commentsPromise} /&gt;
    &lt;/article&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/expandable-comments.tsx"'><code>'use client'

import { Activity, Suspense, useState, use } from 'react'

type Comment = { id: string; text: string; author: string }

export function ExpandableComments({
  commentsPromise,
}: {
  commentsPromise: Promise&lt;Comment[]&gt;
}) {
  const [expanded, setExpanded] = useState(false)

  return (
    &lt;&gt;
      &lt;button onClick={() =&gt; setExpanded((e) =&gt; !e)}&gt;
        {expanded ? 'Hide Comments' : 'Show Comments'}
      &lt;/button&gt;

      &lt;Activity mode={expanded ? 'visible' : 'hidden'}&gt;
        &lt;Suspense fallback={&lt;CommentsSkeleton /&gt;}&gt;
          &lt;Comments commentsPromise={commentsPromise} /&gt;
        &lt;/Suspense&gt;
      &lt;/Activity&gt;
    &lt;/&gt;
  )
}

function Comments({
  commentsPromise,
}: {
  commentsPromise: Promise&lt;Comment[]&gt;
}) {
  const comments = use(commentsPromise)
  return (
    &lt;ul&gt;
      {comments.map((c) =&gt; (
        &lt;li key={c.id}&gt;{c.text}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

function CommentsSkeleton() {
  return &lt;div&gt;Loading comments...&lt;/div&gt;
}</code></pre>
<p>The Server Component starts fetching comments immediately and passes the promise to <code>ExpandableComments</code>. Activity renders the hidden content at lower priority. When the user clicks "Show Comments", the comments appear immediately if the data is ready. Otherwise, Suspense shows <code>CommentsSkeleton</code> until the request completes.</p>
<h3 id="effect-and-media-cleanup">Effect and media cleanup</h3>
<p>When Activity hides content, React runs Effect cleanup functions as it does on unmount. This means timers, subscriptions, and media playback pause automatically if you have proper cleanup:</p>
<pre data-lang="tsx"><code>'use client'

import { useEffect, useState } from 'react'

function LiveTimer() {
  const [count, setCount] = useState(0)

  useEffect(() =&gt; {
    const id = setInterval(() =&gt; setCount((c) =&gt; c + 1), 1000)
    return () =&gt; clearInterval(id) // Pauses when hidden
  }, [])

  return &lt;p&gt;Count: {count}&lt;/p&gt;
}</code></pre>
<p>For media elements like <code>&lt;video&gt;</code> and <code>&lt;audio&gt;</code>, <code>display: none</code> does not stop playback. Add explicit cleanup with <code>useLayoutEffect</code>:</p>
<pre data-lang="tsx"><code>'use client'

import { useLayoutEffect, useRef } from 'react'

function VideoPlayer({ src }: { src: string }) {
  const videoRef = useRef&lt;HTMLVideoElement&gt;(null)

  useLayoutEffect(() =&gt; {
    const video = videoRef.current
    return () =&gt; {
      video?.pause() // Pauses when hidden, preserves playback position
    }
  }, [])

  return &lt;video ref={videoRef} src={src} controls /&gt;
}</code></pre>
<p>When the component becomes visible again, Effects re-run and playback position is preserved since the DOM node was never removed.</p>
<p>If cleanup removes or changes a DOM property, restore it in the Effect's setup. For example, the following Effect releases the video's media resource while hidden and restores its source when shown. It replaces the Effect in <code>VideoPlayer</code> above.</p>
<pre data-lang="tsx highlight={4,7-8}"><code>useLayoutEffect(() =&gt; {
  const video = videoRef.current
  if (!video) return
  video.src = src
  return () =&gt; {
    video.pause()
    video.removeAttribute('src')
    video.load()
  }
}, [src])</code></pre>
<p>Releasing the source also resets playback position. If you only need to stop playback, use the earlier <code>pause()</code> example to preserve it.</p>
<h3 id="tracking-whether-an-effect-has-run-before">Tracking whether an Effect has run before</h3>
<p>Effects run on every hide-to-visible transition, not just the initial mount. A ref can record whether an Effect has run before:</p>
<pre data-lang="tsx"><code>'use client'

import { useEffect, useRef } from 'react'

function TrackedComponent() {
  const hasRunRef = useRef(false)

  useEffect(() =&gt; {
    if (!hasRunRef.current) {
      hasRunRef.current = true
      console.log('Effect ran for the first time')
    } else {
      console.log('Effect ran again')
    }
  }, [])

  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p>The ref persists across hide/show cycles. In development, <a href="https://react.dev/reference/react/StrictMode#fixing-bugs-found-by-re-running-effects-in-development">Strict Mode runs an extra setup and cleanup cycle</a>, so the <code>else</code> branch can also run on initial mount. This records whether the Effect has run before, not whether navigation occurred. Make setup and cleanup safe to repeat.</p>
<h2 id="examples">Examples</h2>
<p>The <a href="https://react-activity-patterns.labs.vercel.dev">Activity Patterns Demo</a> (<a href="https://github.com/nextjs/react-activity-patterns">source</a>) is a Next.js app with Cache Components enabled and three routes. Navigate between them to see state preservation in action:</p>
<ul>
<li><strong>Data</strong> — sortable table and selectable list that keep their state across navigations, plus a reviews section that prerenders in the background</li>
<li><strong>Forms</strong> — filter panel with DOM state (<code>&lt;details&gt;</code>, checkboxes, text inputs) that persists, and a newsletter form that resets after submission using <code>useLayoutEffect</code> cleanup</li>
<li><strong>Side Effects</strong> — a live timer that pauses when you navigate away and resumes when you return, and a video player that auto-pauses with playback position preserved</li>
</ul>
<h2 id="related">Related</h2>
<p>Learn more about Cache Components and preserving UI state.</p>
<ul>
<li><a href="#/docs/app/getting-started/caching">Caching</a>: Learn how to cache data and UI in Next.js</li>
<li><a href="#/docs/app/guides/migrating-to-cache-components">Migrating to Cache Components</a>: Learn how to migrate from route segment configs to Cache Components in Next.js.</li>
</ul>
`
})
