registerDocument("/docs/app/guides/preventing-flash-before-hydration", {
  ko: `<p>페이지 부하에 깜박임으로도 설명된 unstyled content (FOUC)의 플래시는 브라우저가 페이지가 도착하기 전에 페이지를 페인트하는 경우 발생합니다. 누락된 조각은 스타일 시트 또는 브라우저에서만 존재하는 값이 될 수 있습니다. 테마, 로컬 또는 지속적 선호도. 늦게 도착하는 웹 글꼴은 관련 플래시를 유발합니다. 텍스트가 가을 글꼴에 렌더링되고 비형 텍스트 (FOUT)의 플래시로 알려진 스왑합니다.</p>
<p>Next.js는 <a href="#/docs/app/getting-started/css">CSS</a>에서 FOUC를 방지하고 <a href="#/docs/app/getting-started/fonts">next/font</a>로 글꼴을로드 할 때 FOUT을 제거합니다. 이 가이드는 두 가지를 다룹니다. 즉, 첫 번째 페인트 전에 실행되는 인라인 스크립트로 클라이언트 전용 상태로 FOUC를 방지하는 방법을 보여줍니다.</p>
<h2 id="stylesheets-and-fonts">Stylesheets 및 글꼴</h2>
<h3 id="stylesheets">Stylesheets</h3>
<p>CSS를 가져올 때, Next.js는 서버 렌더링 HTML의 <code>&lt;head&gt;</code>에 대한 <code>&lt;link rel="stylesheet"&gt;</code> 태그를 추가합니다. 브라우저는 <code>&lt;head&gt;</code>의 스타일 시트를 페인트하기 전에 기다립니다. 그래서 첫 번째 페인트는 스타일입니다. 클라이언트 측 내비게이션에서 React는 새로운 경로의 스타일 시트를 기다리는 것은 루트를 보여줍니다. <a href="#/docs/app/getting-started/css">↗ import CSS</a></p>
<h3 id="css-in-js">CSS-in-JS</h3>
<p>컴포넌트 렌더링이 링크를 위해 Next.js에 대한 스타일 시트 파일이 없습니다 동안 CSS 규칙을 생성하는 라이브러리. 서버 렌더링 HTML의 규칙을 포함하려면 스타일 레지스트리에서 수집하고 <a href="#/docs/app/api-reference/functions/use-server-inserted-html">useServerInsertedHTML</a>로 삽입하십시오. 레지스트리 없이, 규칙은 HTML에서 누락되며, 페이지는 브라우저에서 라이브러리가 실행될 때까지 unstyled를 칠 수 있습니다. 설정에 <a href="#/docs/app/guides/css-in-js">CSS-in-JS</a>를 참조하십시오.</p>
<h3 id="fonts">글꼴</h3>
<p>사전 로드하지 않고 웹 글꼴은 스타일 시트가 선언 한 후 다운로드 시작되므로 텍스트는 첫 번째 및 스왑에 렌더링 할 수 있습니다. 기본적으로 <a href="#/docs/app/api-reference/components/font">next/font</a> 모듈은 스왑이 덜 눈에 띄는 것을 만듭니다.</p>
<ul>
<li>다른 정적 자산과 글꼴 파일을 제공하므로 브라우저는 다른 소스에 연결되지 않습니다.</li>
<li>그것은 그들을 사용하는 경로에 대한 글꼴 파일을 <a href="#/docs/app/api-reference/components/font#preloading">preloads</a>.</li>
<li>웹 폰트와 일치하도록 조정된 메트릭과 함께 미들백 글꼴을 생성하므로 텍스트는 이전과 스왑 후 같은 공간에 닫힙니다. <a href="#/docs/app/api-reference/components/font#adjustfontfallback">↗ fallback font</a></li>
</ul>
<p>기본 <a href="#/docs/app/api-reference/components/font#display">display</a> 값은 <code>swap</code>이므로 웹 글꼴로드가 떨어지는 글꼴에서 텍스트가 읽기 쉽습니다.</p>
<p><code>/_next/static/</code>에서 <code>Cache-Control</code> 헤더를 <code>public, max-age=31536000, immutable</code>로 변환하여 브라우저가 요청없이 나중에 방문할 수 있습니다. CDN 또는 역 프록시 뒤에 자기 호스트가 있다면, 헤더를 전달하는 것을 확인합니다. 각 페이지 부하에 다시 요청된 글꼴은 각 번의 낙하 글꼴을 표시할 수 있습니다. CDN 캐싱을 참조하십시오. <a href="#/docs/app/guides/cdn-caching#static-assets">↗ CDN caching</a></p>
<p>Stylesheets and fonts are known when the server plays the HTML. 클라이언트 전용 상태는 아니다, 이는이 가이드 주소의 나머지.</p>
<h2 id="client-only-state">Client-only state</h2>
<p>사용자 선호도, 브라우저 설정 및 클라이언트 측 저장은 서버 렌더링 중에 사용할 수 없습니다. 서버는 합리적인 기본을 방출하지만 클라이언트 전용 상태 (현지, 시간대, 테마, 지속적 상호 작용)에 따라 UI는 브라우저에서 업데이트 될 수 있습니다. 브라우저가 그려진 후 수정하면 불면명한 내용 (FOUC)의 플래시를 생산할 수 있습니다.</p>
<p>이 문제에 대한 일반적인 접근 :</p>
<ul>
<li>클라이언트 컴포넌트는 처음 다른 서버와 클라이언트 값을 생성하는 것은 하이드레이션 오류를 발생시킵니다.</li>
<li>하이드레이션 후 <code>useEffect</code>의 상태를 업데이트하면 오류를 피하지만 눈에 띄는 플래시를 도입하고 렌더링을 추가 할 수 있습니다.</li>
<li>서버에서만 렌더링하면 클라이언트 별 포맷을 완전히 제공합니다.</li>
</ul>
<p>브라우저가 HTML을 파로 옮긴 인라인 스크립트를 사용하여 첫 번째 페인트 전에 DOM을 업데이트 할 수 있습니다. 이 가이드는 날짜, 테마 및 지속되는 UI 상태를 다룹니다.</p>
<h2 id="example">예제</h2>
<p>동반자 데모 (출처)는 <code>LANG=ja_JP.UTF-8</code>로 구축되어 서버/클라이언트 로컬 잡화를 시뮬레이션합니다. 비교할 수 있습니다. <a href="https://preventing-flash-before-hydration.labs.vercel.dev/">↗ demo</a> <a href="https://github.com/nextjs/preventing-flash-before-hydration">↗ source</a></p>
<ul>
<li>인라인 스크립트 날짜는 플래시 및 하이드레이션 오류없이 포맷</li>
<li><code>toLocaleDateString()</code>을 직접 호출하는 클라이언트 컴포넌트, 하이드레이션 오류를 표시</li>
<li>게으른 <code>useState</code> 초기화기를 사용하여 <code>localStorage</code>에 개방된 부분을 주장하는 협정</li>
</ul>
<p>Chrome DevTools 센서를 사용하여 로컬 (예 : <code>ru-RU</code>)을 과도하게하고 각 접근 방식이 어떻게 행동하는지 확인하십시오. <a href="https://developer.chrome.com/docs/devtools/sensors">↗ Sensors</a></p>
<h2 id="dates-and-formatting">날짜와 형식</h2>
<p><code>2026-06-15T18:00:00Z</code>과 같은 UTC 타임스탬프는 고정 지점을 나타냅니다. 그러나 디스플레이에 포맷 된 것은 사용자의 로컬 및 시간대에 달려 있습니다. 서버의 <code>toLocaleDateString()</code> 및 <code>Intl.DateTimeFormat</code>는 사용자의 일치하지 않을 수 있는 서버의 설정을 사용합니다.</p>
<h3 id="the-problem">문제</h3>
<p>자연 접근법은 날짜를 형식하는 클라이언트 컴포넌트입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/event-date.tsx"'><code>'use client'

export function EventDate({ date }: { date: string }) {
  return &lt;p&gt;{new Date(date).toLocaleDateString()}&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/event-date.js"'><code>'use client'

export function EventDate({ date }) {
  return &lt;p&gt;{new Date(date).toLocaleDateString()}&lt;/p&gt;
}</code></pre>
<p>SSR 중, <code>toLocaleDateString()</code>은 Node.js에서 실행되며 서버의 로컬(예: eg. <code>6/15/2026</code>. .. 하이드레이션에 React는 브라우저의 컴포넌트를 재 컴파일하고 user's locale(e.g.)를 생성합니다. <code>2026/6/15</code>). React는 잡화를 감지하고 하이드레이션 오류를 발생시키고 사용자가 플래시를 볼 수 있습니다.</p>
<p><code>useEffect</code>과 함께 작업할 수 있지만, 사용자는 서버 형식의 날짜를 먼저 볼 수 있습니다. 서버 컴포넌트는 오류를 완전히 피하지만, 날짜는 서버의 로컬에 영구적으로 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>이 문제는 당신의 기계의 Locale가 브라우저의 일치하면 로컬 개발에서 놓칠 수 있습니다. 브라우저에서 <code>TZ</code> 및 <code>LANG</code>로 dev 서버를 실행하여 초기에 mismatches를 잡으려고 (예를 들어,) <code>TZ=UTC LANG=ja_JP.UTF-8 next dev</code>). <code>TZ=UTC</code>는 UTC에서 대부분의 서버가 실행되기 때문에 좋은 기본입니다.</p>
</blockquote>
<h3 id="fixing-it-with-an-inline-script">인라인 스크립트로 수정</h3>
<p>이 접근 방식을 사용하여 브라우저 형식의 날짜가 React 로드 전에 볼 수 있어야 합니다. 서버 형식의 값 또는 위주자는 허용되지 않으면 <a href="#/docs/app/guides/preventing-flash-before-hydration#rendering-client-specific-content">Rendering client-specific content</a> 를 참조하십시오.</p>
<ol>
<li>서버는 <code>&lt;p&gt;</code>에 locale를 가진 날짜를 렌더링합니다.</li>
<li><code>&lt;script&gt;</code> (<a href="https://react.dev/reference/react-dom/components/common#dangerously-setting-the-inner-html">dangerouslySetInnerHTML</a>)를 원소 후 배치하십시오. 브라우저는 HTML 패싱 중에 비동기적으로 실행되며 첫 번째 페인트 전에 작동합니다.</li>
<li>인라인 스크립트가 React hydrates의 앞에 텍스트를 변경했기 때문에 <a href="https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors">suppressHydrationWarning</a>을 추가합니다. 아래 <code>suppressHydrationWarning</code>을 이해하십시오. <a href="#/docs/app/guides/preventing-flash-before-hydration#understanding-suppresshydrationwarning">↗ 억제물HydrationWarning 이해</a></li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/events/page.tsx"'><code>import { getEvent } from '@/app/lib/events'

export default async function Page() {
  const event = await getEvent('nextjs-conf')

  return (
    &lt;section&gt;
      &lt;h1&gt;{event.name}&lt;/h1&gt;
      &lt;p id="event-date" suppressHydrationWarning&gt;
        {new Date(event.date).toLocaleDateString()}
      &lt;/p&gt;
      &lt;script
        dangerouslySetInnerHTML={{
          __html: \`document.getElementById("event-date").textContent=new Date("\${event.date}").toLocaleDateString()\`,
        }}
      /&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/events/page.js"'><code>import { getEvent } from '@/app/lib/events'

export default async function Page() {
  const event = await getEvent('nextjs-conf')

  return (
    &lt;section&gt;
      &lt;h1&gt;{event.name}&lt;/h1&gt;
      &lt;p id="event-date" suppressHydrationWarning&gt;
        {new Date(event.date).toLocaleDateString()}
      &lt;/p&gt;
      &lt;script
        dangerouslySetInnerHTML={{
          __html: \`document.getElementById("event-date").textContent=new Date("\${event.date}").toLocaleDateString()\`,
        }}
      /&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p>이 페이지는 전체 로드(direct visits, Refreshes)에서 작동합니다. <code>&lt;Link&gt;</code>을 통해 클라이언트 측 내비게이션을 위해 재사용 가능한 컴포넌트를 추출하십시오. <a href="#/docs/app/guides/preventing-flash-before-hydration#extracting-a-reusable-component">↗ 재사용 가능한 컴포넌트 추출</a></p>
<h3 id="understanding-suppresshydrationwarning"><code>suppressHydrationWarning</code> 이해</h3>
<p>React의 수질을 발견하고 텍스트 잡기를 찾을 때 :</p>
<ul>
<li><code>suppressHydrationWarning</code>: React가 하이드레이션 오류로 치료하고 가장 가까운 오류 또는 Suspense 경계에서 클라이언트 렌더링으로 복구합니다. 이 스크립트가 DOM을 다시 컴파일할 때 다시 컴파일하지 않기 때문에, 다른 컴포넌트에 플래시 및 인라인 스크립트 보정을 발생합니다.</li>
<li><code>suppressHydrationWarning</code>: React는 DOM에서 어떤 것을 유지하고 그 요소에 대한 클라이언트의 출력을 버리는 것을 계속합니다. DOM은 이깁니다.</li>
</ul>
<p>인라인 스크립트는 React hydrates의 앞에 DOM에 정확한 값을 넣습니다. Server Components에서도 React는 하이드레이션 중에 RSC 페이로드에 대한 DOM을 비교하고 인라인 스크립트는 텍스트를 변경했습니다. <code>suppressHydrationWarning</code>은 React가 유료로드보다는 DOM을 허용하도록 말합니다.</p>
<h3 id="extracting-a-reusable-component">재사용 가능한 컴포넌트 추출</h3>
<p>DOM 업데이트를 통해 삽입된 스크립트는 브라우저에서 실행되지 않습니다. 클라이언트 측 내비게이션에서 React는 RSC 페이로드의 컴포넌트를 렌더링하고 스크립트가 실행되지 않습니다. 컴포넌트를 클라이언트 컴포넌트로 해결하기: <code>toLocaleDateString()</code>은 소프트 네비게이션의 브라우저에서 직접 실행되며 인라인 스크립트는 하드 네비게이션을 처리합니다. <a href="https://react.dev/reference/react/useId">useId</a>는 각 인스턴스에 대한 안정적인 고유 ID를 생성합니다.</p>
<p>React는 <code>&lt;script&gt;</code> 태그를 생성할 때 개발에서 경고합니다. 이를 피하기 위해 서버와 <code>type="text/plain"</code>를 클라이언트에서 <code>type="text/javascript"</code>를 설정하는 헬퍼의 스크립트를 감싸십시오. <code>'use client'</code>를 사용하여 돕기를 표시하므로 Server Component에 직접 가져올 때도 작동합니다. <code>suppressHydrationWarning</code>는 유형 잡화를 취급합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/inline-script.tsx"'><code>'use client'

export function InlineScript({ html }: { html: string }) {
  return (
    &lt;script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    /&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/inline-script.js"'><code>'use client'

export function InlineScript({ html }) {
  return (
    &lt;script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    /&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/functions/use-server-inserted-html">useServerInsertedHTML</a>는 경고를 피하지만 <code>InlineScript</code>를 여기에서 교체 할 수 없습니다. 컴포넌트의 마크업을 앞두고 스크립트를 삽입하므로 <code>&lt;time&gt;</code> 요소가 존재하기 전에 스크립트가 실행됩니다. 대신 문서에 행동하는 스크립트에 적합합니다. 테마의 테마 스크립트와 같은. <a href="#/docs/app/guides/preventing-flash-before-hydration#themes">↗ Themes</a></p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/local-date.tsx"'><code>'use client'

import { useId } from 'react'
import { InlineScript } from './inline-script'

export function LocalDate({
  date,
  options,
}: {
  date: string
  options?: Intl.DateTimeFormatOptions
}) {
  const id = useId()

  return (
    &lt;&gt;
      &lt;time id={id} dateTime={date} suppressHydrationWarning&gt;
        {new Date(date).toLocaleDateString(undefined, options)}
      &lt;/time&gt;
      &lt;InlineScript
        html={\`{var n=document.getElementById("\${id}");if(n)n.textContent=new Date("\${date}").toLocaleDateString(undefined,\${JSON.stringify(options)})}\`}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/local-date.js"'><code>'use client'

import { useId } from 'react'
import { InlineScript } from './inline-script'

export function LocalDate({ date, options }) {
  const id = useId()

  return (
    &lt;&gt;
      &lt;time id={id} dateTime={date} suppressHydrationWarning&gt;
        {new Date(date).toLocaleDateString(undefined, options)}
      &lt;/time&gt;
      &lt;InlineScript
        html={\`{var n=document.getElementById("\${id}");if(n)n.textContent=new Date("\${date}").toLocaleDateString(undefined,\${JSON.stringify(options)})}\`}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<ul>
<li>하드 네비게이션 (니멀 로드, 새로 고침): 스크립트는 HTML 패싱 중에 실행하고 날짜를 수정합니다. <code>suppressHydrationWarning</code>은 React를 DOM을 수용합니다.</li>
<li>클라이언트 측 내비게이션 (<code>&lt;Link&gt;</code>): <code>toLocaleDateString()</code>는 클라이언트 컴포넌트 렌더링의 일부로 브라우저에서 실행됩니다. 스크립트는 <code>text/plain</code>이고 무시됩니다.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/events/page.tsx"'><code>import { LocalDate } from '@/app/components/local-date'
import { getEvent } from '@/app/lib/events'

export default async function Page() {
  const event = await getEvent('nextjs-conf')

  return (
    &lt;section&gt;
      &lt;h1&gt;{event.name}&lt;/h1&gt;
      &lt;LocalDate
        date={event.date}
        options={{ year: 'numeric', month: 'long', day: 'numeric' }}
      /&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/events/page.js"'><code>import { LocalDate } from '@/app/components/local-date'
import { getEvent } from '@/app/lib/events'

export default async function Page() {
  const event = await getEvent('nextjs-conf')

  return (
    &lt;section&gt;
      &lt;h1&gt;{event.name}&lt;/h1&gt;
      &lt;LocalDate
        date={event.date}
        options={{ year: 'numeric', month: 'long', day: 'numeric' }}
      /&gt;
    &lt;/section&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>dateTime</code> 속성을 가진 <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/time">&lt;time&gt;</a> 요소를 사용하여 엔진과 화면 리더를 검색하면 표시된 텍스트에 상관없이 ISO 문자열을 파싱할 수 있습니다.</li>
<li><code>dangerouslySetInnerHTML</code>과 인라인 스크립트는 <code>'unsafe-inline'</code>을 허용하지 않는 엄격한 콘텐츠 보안 정책에 의해 차단됩니다. 애플리케이션은 CSP를 사용한다면, 당신은 비례를 추가해야 합니다. <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP">↗ Content Security Policies</a> <a href="#/docs/app/guides/content-security-policy">↗ nonce</a></li>
</ul>
</blockquote>
<h2 id="themes">Themes</h2>
<p>여러분의 페이지는 기본 테마(예: 빛)로 서버 렌더링될 수 있지만, 사용자는 <code>localStorage</code>의 어두운 모드 설정을 저장했습니다. 같은 인라인 스크립트 기술 작품 : 값을 읽고 브라우저 페인트 전에 <code>data-theme</code> 속성을 <code>&lt;html&gt;</code>로 설정합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({ children }: LayoutProps&lt;'/'&gt;) {
  return (
    &lt;html lang="en" data-theme="light" suppressHydrationWarning&gt;
      &lt;head&gt;
        &lt;script
          dangerouslySetInnerHTML={{
            __html: \`(function(){try{var t=localStorage.getItem("theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}})()\`,
          }}
        /&gt;
      &lt;/head&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" data-theme="light" suppressHydrationWarning&gt;
      &lt;head&gt;
        &lt;script
          dangerouslySetInnerHTML={{
            __html: \`(function(){try{var t=localStorage.getItem("theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}})()\`,
          }}
        /&gt;
      &lt;/head&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<pre data-lang='css title="app/globals.css"'><code>[data-theme='light'] {
  --background: #ffffff;
  --foreground: #000000;
}

[data-theme='dark'] {
  --background: #0a0a0a;
  --foreground: #ededed;
}</code></pre>
<p>스크립트는 <code>&lt;head&gt;</code>에서 실행되므로 올바른 테마는 어떤 내용이 그려져 있기 전에 적용됩니다. <code>try/catch</code> 핸들은 <code>localStorage</code>가 사용할 수 없는 경우입니다.</p>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/functions/use-server-inserted-html">useServerInsertedHTML</a>의 클라이언트 컴포넌트에서 테마 스크립트를 반환 할 수 있으므로 <code>useRef</code> 플래그와 함께 한 번 삽입됩니다. 이것은 스크립트 경고를 피하지만, 스크립트는 초기 문서에서만 실행됩니다. 그것은 테마에 대한 벌금, 속성이 <code>&lt;html&gt;</code> 탐색을 통해 주장에 설정하기 때문에.</p>
</blockquote>
<h3 id="storing-the-theme-in-a-cookie">쿠키에 대한 테마를 저장</h3>
<p><code>localStorage</code>과는 달리, 쿠키는 모든 요청으로 전송되므로 서버는 <a href="#/docs/app/api-reference/functions/cookies">cookies()</a>로 읽을 수 있습니다. 그러나 루트 레이아웃에서 그것을 읽는 것은 정적 사전 렌더링 (과 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">캐시 컴포넌트</a>의 밑에, 레이아웃 아래 모든 세그먼트를 차단)의 전체 애플리케이션을 선택합니다. 페이지 statically 일반으로 사전 렌더링을 유지하고 여전히 플래시를 방지, 대신 인라인 스크립트에서 쿠키를 읽으십시오 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({ children }: LayoutProps&lt;'/'&gt;) {
  return (
    &lt;html lang="en" data-theme="light" suppressHydrationWarning&gt;
      &lt;head&gt;
        &lt;script
          dangerouslySetInnerHTML={{
            __html: \`(function(){try{var m=document.cookie.match(/(?:^|; )theme=([^;]*)/);if(m)document.documentElement.setAttribute("data-theme",decodeURIComponent(m[1]))}catch(e){}})()\`,
          }}
        /&gt;
      &lt;/head&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" data-theme="light" suppressHydrationWarning&gt;
      &lt;head&gt;
        &lt;script
          dangerouslySetInnerHTML={{
            __html: \`(function(){try{var m=document.cookie.match(/(?:^|; )theme=([^;]*)/);if(m)document.documentElement.setAttribute("data-theme",decodeURIComponent(m[1]))}catch(e){}})()\`,
          }}
        /&gt;
      &lt;/head&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>테마를 전환하려면 <code>&lt;html&gt;</code> 속성을 설정하고 쿠키에 선택을 지속하십시오.</p>
<pre data-lang="js"><code>const theme = 'dark'
document.documentElement.setAttribute('data-theme', theme)
document.cookie = \`theme=\${encodeURIComponent(theme)}; path=/; max-age=31536000; SameSite=Lax\`</code></pre>
<h2 id="syncing-with-react-state">React state와 동기화</h2>
<p>클라이언트 컴포넌트가 상호 작용 상태(Acordion 섹션이 열리기와 같음)을 관리할 때 React의 초기 상태는 인라인 스크립트 세트가 DOM과 일치해야 합니다. 스크립트와 같은 소스에서 읽는 게으른 상태 초기화기를 사용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/accordion.tsx"'><code>'use client'

import { useState, useCallback } from 'react'
import { InlineScript } from './inline-script'

const STORAGE_KEY = 'open-section'

const sections = [
  {
    id: 'setup',
    title: 'Setup',
    content: 'Install dependencies and create your project.',
  },
  {
    id: 'usage',
    title: 'Usage',
    content: 'Import the component and pass your data.',
  },
  {
    id: 'deploy',
    title: 'Deploy',
    content: 'Push to your Git provider and deploy.',
  },
]

const DEFAULT_ID = sections[0].id
const SECTION_IDS = sections.map((s) =&gt; s.id)

export function Accordion() {
  const [openId, setOpenId] = useState(() =&gt; {
    if (typeof window === 'undefined') return DEFAULT_ID
    return localStorage.getItem(STORAGE_KEY) ?? DEFAULT_ID
  })

  const handleToggle = useCallback(
    (id: string) =&gt; (e: React.ToggleEvent&lt;HTMLDetailsElement&gt;) =&gt; {
      if (e.newState === 'open') {
        setOpenId(id)
        localStorage.setItem(STORAGE_KEY, id)
      }
    },
    []
  )

  return (
    &lt;div&gt;
      {sections.map((section) =&gt; (
        &lt;details
          key={section.id}
          name="accordion"
          id={\`section-\${section.id}\`}
          open={openId === section.id}
          onToggle={handleToggle(section.id)}
        &gt;
          &lt;summary&gt;{section.title}&lt;/summary&gt;
          &lt;p&gt;{section.content}&lt;/p&gt;
        &lt;/details&gt;
      ))}
      &lt;InlineScript
        html={\`{var id=localStorage.getItem("\${STORAGE_KEY}")??"\${DEFAULT_ID}";\${JSON.stringify(SECTION_IDS)}.forEach(function(s){var el=document.getElementById("section-"+s);if(el){if(s===id)el.setAttribute("open","");else el.removeAttribute("open")}})}\`}
      /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/accordion.js"'><code>'use client'

import { useState, useCallback } from 'react'
import { InlineScript } from './inline-script'

const STORAGE_KEY = 'open-section'

const sections = [
  {
    id: 'setup',
    title: 'Setup',
    content: 'Install dependencies and create your project.',
  },
  {
    id: 'usage',
    title: 'Usage',
    content: 'Import the component and pass your data.',
  },
  {
    id: 'deploy',
    title: 'Deploy',
    content: 'Push to your Git provider and deploy.',
  },
]

const DEFAULT_ID = sections[0].id
const SECTION_IDS = sections.map((s) =&gt; s.id)

export function Accordion() {
  const [openId, setOpenId] = useState(() =&gt; {
    if (typeof window === 'undefined') return DEFAULT_ID
    return localStorage.getItem(STORAGE_KEY) ?? DEFAULT_ID
  })

  const handleToggle = useCallback(
    (id) =&gt; (e) =&gt; {
      if (e.newState === 'open') {
        setOpenId(id)
        localStorage.setItem(STORAGE_KEY, id)
      }
    },
    []
  )

  return (
    &lt;div&gt;
      {sections.map((section) =&gt; (
        &lt;details
          key={section.id}
          name="accordion"
          id={\`section-\${section.id}\`}
          open={openId === section.id}
          onToggle={handleToggle(section.id)}
        &gt;
          &lt;summary&gt;{section.title}&lt;/summary&gt;
          &lt;p&gt;{section.content}&lt;/p&gt;
        &lt;/details&gt;
      ))}
      &lt;InlineScript
        html={\`{var id=localStorage.getItem("\${STORAGE_KEY}")??"\${DEFAULT_ID}";\${JSON.stringify(SECTION_IDS)}.forEach(function(s){var el=document.getElementById("section-"+s);if(el){if(s===id)el.setAttribute("open","");else el.removeAttribute("open")}})}\`}
      /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>인라인 스크립트와 게으른 <code>useState</code> 초기화기 모두 <code>localStorage</code>에서 읽습니다. 그들은 항상 동의하므로 React의 초기 상태는 DOM에 일치합니다.</p>
<h2 id="re-applying-attributes-in-development">개발의 Re-applying 속성</h2>
<p>인라인 스크립트는 파싱 중에 속성을 설정합니다. 모든 생산 빌드가 필요합니다. 개발에서 React의 Strict Mode는 표면 버그로 한 번 컴포넌트를 다시 배포하고 <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code> 및 <code>&lt;body&gt;</code>를 JSX에서 관리하는 속성에 다시 설정하는 것을 다시 설정합니다. 페이지는 속성없이 렌더링, 진실의 값의 소스를 무시. <a href="https://react.dev/reference/react/StrictMode">↗ React's Strict Mode</a></p>
<p>이 수정하는 방법 모두 인라인 스크립트없이 무엇을 할 것입니다. 클라이언트에 저장 된 값을 읽고 테마를 소유하는 컴포넌트에서 <a href="https://react.dev/reference/react/useLayoutEffect">useLayoutEffect</a>에서 페인트 전에 실행됩니다 : <a href="#/docs/app/guides/preventing-flash-before-hydration#why-not-useeffect">↗ before paint</a></p>
<pre data-lang='tsx title="app/components/theme-toggle.tsx"'><code>'use client'

import { useLayoutEffect } from 'react'

export function ThemeToggle() {
  // Re-apply after React clears it on the dev remount. This is a no-op in production.
  useLayoutEffect(() =&gt; {
    const theme = localStorage.getItem('theme')
    if (theme) document.documentElement.setAttribute('data-theme', theme)
  }, [])

  function toggle() {
    const next =
      (localStorage.getItem('theme') ?? 'light') === 'dark' ? 'light' : 'dark'
    localStorage.setItem('theme', next)
    document.documentElement.setAttribute('data-theme', next)
  }

  return &lt;button onClick={toggle}&gt;Toggle theme&lt;/button&gt;
}</code></pre>
<h2 id="when-to-use-other-approaches">다른 접근법을 사용할 때</h2>
<p>브라우저가 서버 생성된 값을 재사용할 수 있다면, prop로 전달하십시오. 첫 번째 페인트 전에 브라우저 별 값이 볼 수 있을 때 인라인 스크립트를 사용하세요. <a href="#/docs/app/getting-started/server-and-client-components#passing-data-from-server-to-client-components">↗ pass it as a prop</a></p>
<table>
<thead>
<tr>
<th>Situation</th>
<th>Approach</th>
</tr>
</thead>
<tbody><tr>
<td>날짜는 요청에 따라 다릅니다 (코크리, 헤더)</td>
<td><a href="#/docs/app/api-reference/functions/headers">headers()</a> 또는 <a href="#/docs/app/api-reference/functions/cookies">cookies()</a>를 사용하여 요청 데이터 및 형식 서버 측을 읽으십시오.</td>
</tr>
<tr>
<td>실시간 업데이트 (countdown timers, Clocks)</td>
<td>서버와 클라이언트에 동일한 초기값을 사용하여, 그 후에 효력을 안으로 새롭게 합니다 <a href="https://nextjs.org/docs/messages/blocking-prerender-current-time-client#move-into-effect-or-event-handler">↗ update it in an effect</a></td>
</tr>
<tr>
<td>이미 완전히 역동적 인 페이지가</td>
<td><code>Accept-Language</code> 헤더를 사용하여 서버에서 날짜를 지정합니다.</td>
</tr>
<tr>
<td>언어 간의 Translating 내용</td>
<td>per-locale static build 또는 동적 렌더링을 사용하여 국제화 <a href="#/docs/app/guides/internationalization">↗ internationalization</a></td>
</tr>
<tr>
<td>브라우저 별 콘텐츠는 하이드레이션까지 기다릴 수 있습니다.</td>
<td>서버 렌더링 fallback을 표시합니다. <a href="#/docs/app/guides/preventing-flash-before-hydration#rendering-client-specific-content">↗ server-rendered fallback</a></td>
</tr>
<tr>
<td>UI는 네트워크 상태와 같은 브라우저 값을 변경하는 것을 허용합니다.</td>
<td>서버 스냅샷을 사용하여 <code>useSyncExternalStore</code>을 사용하여 하이드레이션가 서버 렌더링 값으로 시작합니다. <a href="https://react.dev/reference/react/useSyncExternalStore#adding-support-for-server-rendering">↗ useSyncExternalStore with a server snapshot</a></td>
</tr>
</tbody></table>
<h3 id="rendering-client-specific-content">고객 별 콘텐츠 렌더링</h3>
<p>서버 형식의 날짜가 첫 번째 페인트에 유용하면 브라우저 전용 컴포넌트에 대한 fallback으로 표시됩니다. 서버에서 라벨을 한 번 Compute: <a href="#/docs/app/guides/single-page-applications#rendering-components-only-in-the-browser">↗ browser-only component</a></p>
<pre data-lang='jsx title="app/page.js"'><code>import { LocalDateWithFallback } from '@/app/components/browser-date'

export default function Page() {
  const date = '2026-06-15T18:00:00Z'
  const serverLabel = new Date(date).toLocaleDateString()

  return &lt;LocalDateWithFallback date={date} serverLabel={serverLabel} /&gt;
}</code></pre>
<p>그 라벨이 미끄러운 형태로 변경됩니다. <code>use(browser())</code> 이후 자체 버전의 브라우저 형식은 다음과 같습니다.</p>
<pre data-lang='jsx title="app/components/browser-date.js"'><code>'use client'

import { Suspense, use } from 'react'
import { browser } from 'react-dom'

function BrowserDate({ date }) {
  use(browser())

  return &lt;time dateTime={date}&gt;{new Date(date).toLocaleDateString()}&lt;/time&gt;
}

export function LocalDateWithFallback({ date, serverLabel }) {
  return (
    &lt;Suspense fallback={&lt;time dateTime={date}&gt;{serverLabel}&lt;/time&gt;}&gt;
      &lt;BrowserDate date={date} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>React가 fallback을 대체할 때 날짜를 변경할 수 있습니다. 브라우저 형식의 날짜가 첫 번째 페인트에 표시되어야하면 인라인 스크립트를 사용합니다. 컴포넌트를 로드하고 클릭 후 첫 번째 렌더링을 위해 그 컴포넌트에 대한 서버 렌더링 된 내용이 없습니다. <a href="#/docs/app/guides/preventing-flash-before-hydration#fixing-it-with-an-inline-script">↗ inline script</a> <a href="#/docs/app/guides/lazy-loading#loading-on-interaction">↗ loaded and first rendered after a click</a></p>
<h3 id="why-not-useeffect"><code>useEffect</code>이 아닌 이유는?</h3>
<p>React의 두 개의 패스 렌더링 예제는 서버와 하이드레이션 중에 동일한 위주를 사용하고, 그 다음 효과에 업데이트합니다. 사용자는 effect run 전에 placeholder를 볼 수 있습니다. 이 효과에서 state를 동시에 설정하면 렌더링과 트리거 <a href="https://react.dev/reference/eslint-plugin-react-hooks/lints/set-state-in-effect">react-hooks/set-state-in-effect</a>을 추가합니다. <a href="https://react.dev/reference/react/useEffect#displaying-different-content-on-the-server-and-the-client">↗ two-pass rendering example</a></p>
<p><code>useLayoutEffect</code>는 페인트 전에 실행하지만 하이드레이션 후. 그것은 하이드레이션와 페인트 사이의 플래시를 방지하지만 HTML 도착과 React 하이드레이션 사이에 플래시가 아닙니다. 느린 연결에서, 브라우저는 React가 로드되기 전에 서버 HTML을 페인트합니다. 인라인 스크립트는 HTML 패싱 중에 실행되며 React가 참여하기 전에 실행됩니다.</p>
<h3 id="why-not-read-from-headers-or-cookies-at-request-time">왜 요청 시간에 헤더 또는 쿠키에서 읽지?</h3>
<p><code>Accept-Language</code>을 <code>await headers()</code>로 읽으시면 서버 형식을 퀘스트할 수 있습니다. Cache 컴포넌트로, 당신은 단지 일정한 페이지의 나머지는 멈춘다 Suspense fallback에서 날짜를 감싸 수 있습니다. 하지만 즉시 콘텐츠 대신 낙하를 표시해야 하며 <code>Accept-Language</code>은 시간대 정보를 포함하지 않습니다.</p>
<h2 id="next-steps">다음 단계</h2>
<ul>
<li>요청 데이터를 기반으로 한 형식을 사용할 때 쿠키 또는 헤더를 읽으십시오. <a href="#/docs/app/api-reference/functions/cookies">↗ Read cookies</a> <a href="#/docs/app/api-reference/functions/headers">↗ headers</a></li>
<li>다국어 지원을위한 국제화 구성. <a href="#/docs/app/guides/internationalization">↗ Configure internationalization</a></li>
<li>의 일반적인 원인에 대한 해결책을위한 <a href="https://nextjs.org/docs/messages/react-hydration-error">React hydration error</a>.</li>
</ul>
`,
  en: `<p>A flash of unstyled content (FOUC), also described as a flicker on page load, happens when the browser paints a page before something the page depends on has arrived. The missing piece can be a stylesheet, or a value that only exists in the browser, such as a theme, a locale, or a persisted preference. A web font that arrives late causes a related flash, where text renders in a fallback font and then swaps, known as a flash of unstyled text (FOUT).</p>
<p>Next.js prevents FOUC from the <a href="#/docs/app/getting-started/css">CSS</a> you import and reduces FOUT when you load fonts with <a href="#/docs/app/getting-started/fonts"><code>next/font</code></a>. This guide covers both, then shows how to prevent FOUC from client-only state with an inline script that runs before the first paint.</p>
<h2 id="stylesheets-and-fonts">Stylesheets and fonts</h2>
<h3 id="stylesheets">Stylesheets</h3>
<p>When you <a href="#/docs/app/getting-started/css">import CSS</a>, Next.js adds a <code>&lt;link rel="stylesheet"&gt;</code> tag for it to the <code>&lt;head&gt;</code> of the server-rendered HTML. The browser waits for the stylesheets in <code>&lt;head&gt;</code> before it paints, so the first paint is styled. On a client-side navigation, React waits for the new route's stylesheets to load before it shows the route.</p>
<h3 id="css-in-js">CSS-in-JS</h3>
<p>Libraries that generate CSS rules while your components render have no stylesheet file for Next.js to link. To include the rules in the server-rendered HTML, collect them in a style registry and insert them with <a href="#/docs/app/api-reference/functions/use-server-inserted-html"><code>useServerInsertedHTML</code></a>. Without a registry, the rules are missing from the HTML and the page can paint unstyled until the library runs in the browser. See <a href="#/docs/app/guides/css-in-js">CSS-in-JS</a> for the setup.</p>
<h3 id="fonts">Fonts</h3>
<p>Without preloading, a web font starts downloading after the stylesheet that declares it, so text can render in a fallback font first and then swap. By default, the <a href="#/docs/app/api-reference/components/font"><code>next/font</code></a> module makes the swap less visible:</p>
<ul>
<li>It serves the font files with your other static assets, so the browser doesn't open a connection to another origin.</li>
<li>It <a href="#/docs/app/api-reference/components/font#preloading">preloads</a> the font files for the routes that use them.</li>
<li>It generates a <a href="#/docs/app/api-reference/components/font#adjustfontfallback">fallback font</a> with metrics adjusted to match the web font, so the text takes up close to the same space before and after the swap.</li>
</ul>
<p>The default <a href="#/docs/app/api-reference/components/font#display"><code>display</code></a> value is <code>swap</code>, so text is readable in the fallback font while the web font loads.</p>
<p>Font files are served from <code>/_next/static/</code> with a <code>Cache-Control</code> header of <code>public, max-age=31536000, immutable</code>, so the browser can reuse them on later visits without a request. If you self-host behind a CDN or reverse proxy, check that it forwards the header. A font that is requested again on each page load can show the fallback font each time. See <a href="#/docs/app/guides/cdn-caching#static-assets">CDN caching</a>.</p>
<p>Stylesheets and fonts are known when the server renders the HTML. Client-only state is not, which is what the rest of this guide addresses.</p>
<h2 id="client-only-state">Client-only state</h2>
<p>User preferences, browser settings, and client-side storage aren't available during server rendering. The server emits a reasonable default, but UI that depends on client-only state (locale, time zone, theme, persisted interactions) may need to be updated in the browser. Correcting it after the browser has painted can produce a flash of unstyled content (FOUC).</p>
<p>Some common approaches to this problem:</p>
<ul>
<li>A Client Component that initially renders different server and client values causes a hydration error.</li>
<li>Updating state in <code>useEffect</code> after hydration avoids the error but can introduce a visible flash and adds a render.</li>
<li>Rendering only on the server means giving up on client-specific formatting entirely.</li>
</ul>
<p>Using an <strong>inline script</strong> that runs synchronously as the browser parses the HTML, you can update the DOM <strong>before the first paint</strong>. This guide covers dates, themes, and persisted UI state.</p>
<h2 id="example">Example</h2>
<p>The companion <a href="https://preventing-flash-before-hydration.labs.vercel.dev/">demo</a> (<a href="https://github.com/nextjs/preventing-flash-before-hydration">source</a>) is built with <code>LANG=ja_JP.UTF-8</code> to simulate a server/client locale mismatch. It lets you compare:</p>
<ul>
<li>Inline script date formatting with no flash and no hydration error</li>
<li>A Client Component that calls <code>toLocaleDateString()</code> directly, showing the hydration error</li>
<li>An accordion that persists its open section to <code>localStorage</code> using a lazy <code>useState</code> initializer</li>
</ul>
<p>Use Chrome DevTools <a href="https://developer.chrome.com/docs/devtools/sensors">Sensors</a> to override your locale (e.g. <code>ru-RU</code>) and see how each approach behaves.</p>
<h2 id="dates-and-formatting">Dates and formatting</h2>
<p>A UTC timestamp like <code>2026-06-15T18:00:00Z</code> represents a fixed point in time, but how it is formatted for display depends on the user's locale and time zone. <code>toLocaleDateString()</code> and <code>Intl.DateTimeFormat</code> on the server use the server's settings, which may not match the user's.</p>
<h3 id="the-problem">The problem</h3>
<p>A natural approach is a Client Component that formats the date:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/event-date.tsx"'><code>'use client'

export function EventDate({ date }: { date: string }) {
  return &lt;p&gt;{new Date(date).toLocaleDateString()}&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/event-date.js"'><code>'use client'

export function EventDate({ date }) {
  return &lt;p&gt;{new Date(date).toLocaleDateString()}&lt;/p&gt;
}</code></pre>
<p>During SSR, <code>toLocaleDateString()</code> runs in Node.js and formats using the server's locale (e.g. <code>6/15/2026</code>). On hydration, React re-executes the component in the browser and produces the user's locale (e.g. <code>2026/6/15</code>). React detects the mismatch, throws a hydration error, and the user sees a flash.</p>
<p>You could work around this with <code>useEffect</code> to update the date after hydration, but the user still sees the server-formatted date first. A Server Component avoids the error entirely, but the date is permanently in the server's locale.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This issue is easy to miss in local development if your machine's locale matches your browser's. Run your dev server with <code>TZ</code> and <code>LANG</code> set differently from your browser to catch mismatches early (e.g. <code>TZ=UTC LANG=ja_JP.UTF-8 next dev</code>). <code>TZ=UTC</code> is a good default since most servers run in UTC.</p>
</blockquote>
<h3 id="fixing-it-with-an-inline-script">Fixing it with an inline script</h3>
<p>Use this approach when the browser-formatted date must be visible before React loads. If a server-formatted value or placeholder is acceptable, see <a href="#/docs/app/guides/preventing-flash-before-hydration#rendering-client-specific-content">Rendering client-specific content</a>.</p>
<ol>
<li>The server renders the date with its locale into a <code>&lt;p&gt;</code>.</li>
<li>Place a <code>&lt;script&gt;</code> (via <a href="https://react.dev/reference/react-dom/components/common#dangerously-setting-the-inner-html"><code>dangerouslySetInnerHTML</code></a>) after the element. The browser runs it <strong>synchronously</strong> during HTML parsing, before the first paint.</li>
<li>Add <a href="https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors"><code>suppressHydrationWarning</code></a> to the element, since the inline script changes the text before React hydrates. See <a href="#/docs/app/guides/preventing-flash-before-hydration#understanding-suppresshydrationwarning">Understanding <code>suppressHydrationWarning</code></a> below.</li>
</ol>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/events/page.tsx"'><code>import { getEvent } from '@/app/lib/events'

export default async function Page() {
  const event = await getEvent('nextjs-conf')

  return (
    &lt;section&gt;
      &lt;h1&gt;{event.name}&lt;/h1&gt;
      &lt;p id="event-date" suppressHydrationWarning&gt;
        {new Date(event.date).toLocaleDateString()}
      &lt;/p&gt;
      &lt;script
        dangerouslySetInnerHTML={{
          __html: \`document.getElementById("event-date").textContent=new Date("\${event.date}").toLocaleDateString()\`,
        }}
      /&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/events/page.js"'><code>import { getEvent } from '@/app/lib/events'

export default async function Page() {
  const event = await getEvent('nextjs-conf')

  return (
    &lt;section&gt;
      &lt;h1&gt;{event.name}&lt;/h1&gt;
      &lt;p id="event-date" suppressHydrationWarning&gt;
        {new Date(event.date).toLocaleDateString()}
      &lt;/p&gt;
      &lt;script
        dangerouslySetInnerHTML={{
          __html: \`document.getElementById("event-date").textContent=new Date("\${event.date}").toLocaleDateString()\`,
        }}
      /&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p>This works on full page loads (direct visits, refreshes). For client-side navigations via <code>&lt;Link&gt;</code>, see <a href="#/docs/app/guides/preventing-flash-before-hydration#extracting-a-reusable-component">Extracting a reusable component</a>.</p>
<h3 id="understanding-suppresshydrationwarning">Understanding <code>suppressHydrationWarning</code></h3>
<p>When React hydrates and finds a text mismatch:</p>
<ul>
<li><strong>Without <code>suppressHydrationWarning</code></strong>: React treats it as a hydration error and recovers by client-rendering from the nearest error or Suspense boundary. This causes a flash, and inline script corrections on <strong>other components within that boundary are lost</strong> because the scripts don't re-execute when React rebuilds the DOM.</li>
<li><strong>With <code>suppressHydrationWarning</code></strong>: React keeps whatever is in the DOM and discards the client's output for that element. The DOM wins.</li>
</ul>
<p>The inline script puts the correct value in the DOM before React hydrates. Even for Server Components, React compares the DOM against the RSC payload during hydration, and the inline script has changed the text. <code>suppressHydrationWarning</code> tells React to accept the DOM rather than the payload.</p>
<h3 id="extracting-a-reusable-component">Extracting a reusable component</h3>
<p>Scripts inserted via DOM updates don't execute in the browser. On client-side navigations, React renders the component from the RSC payload and the script won't run. Making the component a Client Component solves this: <code>toLocaleDateString()</code> runs directly in the browser on soft navigations, while the inline script handles hard navigations. <a href="https://react.dev/reference/react/useId"><code>useId</code></a> generates a stable unique ID for each instance.</p>
<p>React also warns in development when rendering produces <code>&lt;script&gt;</code> tags. To avoid this, wrap the script in a helper that sets <code>type="text/javascript"</code> on the server and <code>type="text/plain"</code> on the client. Mark the helper with <code>'use client'</code> so it also works when imported directly by a Server Component. <code>suppressHydrationWarning</code> handles the type mismatch.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/inline-script.tsx"'><code>'use client'

export function InlineScript({ html }: { html: string }) {
  return (
    &lt;script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    /&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/inline-script.js"'><code>'use client'

export function InlineScript({ html }) {
  return (
    &lt;script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    /&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><a href="#/docs/app/api-reference/functions/use-server-inserted-html"><code>useServerInsertedHTML</code></a> also avoids the warning, but it can't replace <code>InlineScript</code> here. It inserts the script ahead of the component's markup, so the script runs before the <code>&lt;time&gt;</code> element exists. It suits scripts that act on the document instead, such as the theme script in <a href="#/docs/app/guides/preventing-flash-before-hydration#themes">Themes</a>.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/local-date.tsx"'><code>'use client'

import { useId } from 'react'
import { InlineScript } from './inline-script'

export function LocalDate({
  date,
  options,
}: {
  date: string
  options?: Intl.DateTimeFormatOptions
}) {
  const id = useId()

  return (
    &lt;&gt;
      &lt;time id={id} dateTime={date} suppressHydrationWarning&gt;
        {new Date(date).toLocaleDateString(undefined, options)}
      &lt;/time&gt;
      &lt;InlineScript
        html={\`{var n=document.getElementById("\${id}");if(n)n.textContent=new Date("\${date}").toLocaleDateString(undefined,\${JSON.stringify(options)})}\`}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/local-date.js"'><code>'use client'

import { useId } from 'react'
import { InlineScript } from './inline-script'

export function LocalDate({ date, options }) {
  const id = useId()

  return (
    &lt;&gt;
      &lt;time id={id} dateTime={date} suppressHydrationWarning&gt;
        {new Date(date).toLocaleDateString(undefined, options)}
      &lt;/time&gt;
      &lt;InlineScript
        html={\`{var n=document.getElementById("\${id}");if(n)n.textContent=new Date("\${date}").toLocaleDateString(undefined,\${JSON.stringify(options)})}\`}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<ul>
<li><strong>Hard navigation</strong> (initial load, refresh): The script executes during HTML parsing and corrects the date. <code>suppressHydrationWarning</code> tells React to accept the DOM.</li>
<li><strong>Client-side navigation</strong> (via <code>&lt;Link&gt;</code>): <code>toLocaleDateString()</code> runs in the browser as part of the Client Component render. The script is <code>text/plain</code> and ignored.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/events/page.tsx"'><code>import { LocalDate } from '@/app/components/local-date'
import { getEvent } from '@/app/lib/events'

export default async function Page() {
  const event = await getEvent('nextjs-conf')

  return (
    &lt;section&gt;
      &lt;h1&gt;{event.name}&lt;/h1&gt;
      &lt;LocalDate
        date={event.date}
        options={{ year: 'numeric', month: 'long', day: 'numeric' }}
      /&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/events/page.js"'><code>import { LocalDate } from '@/app/components/local-date'
import { getEvent } from '@/app/lib/events'

export default async function Page() {
  const event = await getEvent('nextjs-conf')

  return (
    &lt;section&gt;
      &lt;h1&gt;{event.name}&lt;/h1&gt;
      &lt;LocalDate
        date={event.date}
        options={{ year: 'numeric', month: 'long', day: 'numeric' }}
      /&gt;
    &lt;/section&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Use a <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/time"><code>&lt;time&gt;</code></a> element with a <code>dateTime</code> attribute so search engines and screen readers can parse the ISO string regardless of the displayed text.</li>
<li>Inline scripts with <code>dangerouslySetInnerHTML</code> are blocked by strict <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP">Content Security Policies</a> that don't allow <code>'unsafe-inline'</code>. If your app uses a CSP, you'll need to add a <a href="#/docs/app/guides/content-security-policy">nonce</a>.</li>
</ul>
</blockquote>
<h2 id="themes">Themes</h2>
<p>Your page may be server-rendered with a default theme (e.g. light), but the user has saved a dark mode preference in <code>localStorage</code>. The same inline script technique works: read the value and set a <code>data-theme</code> attribute on <code>&lt;html&gt;</code> before the browser paints.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({ children }: LayoutProps&lt;'/'&gt;) {
  return (
    &lt;html lang="en" data-theme="light" suppressHydrationWarning&gt;
      &lt;head&gt;
        &lt;script
          dangerouslySetInnerHTML={{
            __html: \`(function(){try{var t=localStorage.getItem("theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}})()\`,
          }}
        /&gt;
      &lt;/head&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" data-theme="light" suppressHydrationWarning&gt;
      &lt;head&gt;
        &lt;script
          dangerouslySetInnerHTML={{
            __html: \`(function(){try{var t=localStorage.getItem("theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}})()\`,
          }}
        /&gt;
      &lt;/head&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<pre data-lang='css title="app/globals.css"'><code>[data-theme='light'] {
  --background: #ffffff;
  --foreground: #000000;
}

[data-theme='dark'] {
  --background: #0a0a0a;
  --foreground: #ededed;
}</code></pre>
<p>The script runs in <code>&lt;head&gt;</code>, so the correct theme is applied before any content is painted. The <code>try/catch</code> handles cases where <code>localStorage</code> is unavailable.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You can also return the theme script from <a href="#/docs/app/api-reference/functions/use-server-inserted-html"><code>useServerInsertedHTML</code></a> in a Client Component, with a <code>useRef</code> flag so it's only inserted once. This avoids the script warning, but the script runs on the initial document only. That's fine for a theme, because the attribute it sets on <code>&lt;html&gt;</code> persists across navigations.</p>
</blockquote>
<h3 id="storing-the-theme-in-a-cookie">Storing the theme in a cookie</h3>
<p>Unlike <code>localStorage</code>, a cookie is sent with every request, so the server <em>can</em> read it with <a href="#/docs/app/api-reference/functions/cookies"><code>cookies()</code></a>. But reading it in the root layout opts the entire app out of static prerendering (and under <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a>, forces blocking every segment under the layout). To keep the page statically prerendered with a generic default and still avoid the flash, read the cookie in the inline script instead:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>export default function RootLayout({ children }: LayoutProps&lt;'/'&gt;) {
  return (
    &lt;html lang="en" data-theme="light" suppressHydrationWarning&gt;
      &lt;head&gt;
        &lt;script
          dangerouslySetInnerHTML={{
            __html: \`(function(){try{var m=document.cookie.match(/(?:^|; )theme=([^;]*)/);if(m)document.documentElement.setAttribute("data-theme",decodeURIComponent(m[1]))}catch(e){}})()\`,
          }}
        /&gt;
      &lt;/head&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>export default function RootLayout({ children }) {
  return (
    &lt;html lang="en" data-theme="light" suppressHydrationWarning&gt;
      &lt;head&gt;
        &lt;script
          dangerouslySetInnerHTML={{
            __html: \`(function(){try{var m=document.cookie.match(/(?:^|; )theme=([^;]*)/);if(m)document.documentElement.setAttribute("data-theme",decodeURIComponent(m[1]))}catch(e){}})()\`,
          }}
        /&gt;
      &lt;/head&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>To switch themes, set the attribute on <code>&lt;html&gt;</code> and persist the choice to the cookie:</p>
<pre data-lang="js"><code>const theme = 'dark'
document.documentElement.setAttribute('data-theme', theme)
document.cookie = \`theme=\${encodeURIComponent(theme)}; path=/; max-age=31536000; SameSite=Lax\`</code></pre>
<h2 id="syncing-with-react-state">Syncing with React state</h2>
<p>When a Client Component manages interactive state (like which accordion section is open), React's initial state must match the DOM that the inline script set. Use a <strong>lazy state initializer</strong> that reads from the same source as the script.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/accordion.tsx"'><code>'use client'

import { useState, useCallback } from 'react'
import { InlineScript } from './inline-script'

const STORAGE_KEY = 'open-section'

const sections = [
  {
    id: 'setup',
    title: 'Setup',
    content: 'Install dependencies and create your project.',
  },
  {
    id: 'usage',
    title: 'Usage',
    content: 'Import the component and pass your data.',
  },
  {
    id: 'deploy',
    title: 'Deploy',
    content: 'Push to your Git provider and deploy.',
  },
]

const DEFAULT_ID = sections[0].id
const SECTION_IDS = sections.map((s) =&gt; s.id)

export function Accordion() {
  const [openId, setOpenId] = useState(() =&gt; {
    if (typeof window === 'undefined') return DEFAULT_ID
    return localStorage.getItem(STORAGE_KEY) ?? DEFAULT_ID
  })

  const handleToggle = useCallback(
    (id: string) =&gt; (e: React.ToggleEvent&lt;HTMLDetailsElement&gt;) =&gt; {
      if (e.newState === 'open') {
        setOpenId(id)
        localStorage.setItem(STORAGE_KEY, id)
      }
    },
    []
  )

  return (
    &lt;div&gt;
      {sections.map((section) =&gt; (
        &lt;details
          key={section.id}
          name="accordion"
          id={\`section-\${section.id}\`}
          open={openId === section.id}
          onToggle={handleToggle(section.id)}
        &gt;
          &lt;summary&gt;{section.title}&lt;/summary&gt;
          &lt;p&gt;{section.content}&lt;/p&gt;
        &lt;/details&gt;
      ))}
      &lt;InlineScript
        html={\`{var id=localStorage.getItem("\${STORAGE_KEY}")??"\${DEFAULT_ID}";\${JSON.stringify(SECTION_IDS)}.forEach(function(s){var el=document.getElementById("section-"+s);if(el){if(s===id)el.setAttribute("open","");else el.removeAttribute("open")}})}\`}
      /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/accordion.js"'><code>'use client'

import { useState, useCallback } from 'react'
import { InlineScript } from './inline-script'

const STORAGE_KEY = 'open-section'

const sections = [
  {
    id: 'setup',
    title: 'Setup',
    content: 'Install dependencies and create your project.',
  },
  {
    id: 'usage',
    title: 'Usage',
    content: 'Import the component and pass your data.',
  },
  {
    id: 'deploy',
    title: 'Deploy',
    content: 'Push to your Git provider and deploy.',
  },
]

const DEFAULT_ID = sections[0].id
const SECTION_IDS = sections.map((s) =&gt; s.id)

export function Accordion() {
  const [openId, setOpenId] = useState(() =&gt; {
    if (typeof window === 'undefined') return DEFAULT_ID
    return localStorage.getItem(STORAGE_KEY) ?? DEFAULT_ID
  })

  const handleToggle = useCallback(
    (id) =&gt; (e) =&gt; {
      if (e.newState === 'open') {
        setOpenId(id)
        localStorage.setItem(STORAGE_KEY, id)
      }
    },
    []
  )

  return (
    &lt;div&gt;
      {sections.map((section) =&gt; (
        &lt;details
          key={section.id}
          name="accordion"
          id={\`section-\${section.id}\`}
          open={openId === section.id}
          onToggle={handleToggle(section.id)}
        &gt;
          &lt;summary&gt;{section.title}&lt;/summary&gt;
          &lt;p&gt;{section.content}&lt;/p&gt;
        &lt;/details&gt;
      ))}
      &lt;InlineScript
        html={\`{var id=localStorage.getItem("\${STORAGE_KEY}")??"\${DEFAULT_ID}";\${JSON.stringify(SECTION_IDS)}.forEach(function(s){var el=document.getElementById("section-"+s);if(el){if(s===id)el.setAttribute("open","");else el.removeAttribute("open")}})}\`}
      /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>The inline script and the lazy <code>useState</code> initializer both read from <code>localStorage</code>. They always agree, so React's initial state matches the DOM.</p>
<h2 id="re-applying-attributes-in-development">Re-applying attributes in development</h2>
<p>The inline script sets the attribute during parsing, which is all a production build needs. In development, though, <a href="https://react.dev/reference/react/StrictMode">React's Strict Mode</a> remounts components once to surface bugs, and on that remount it resets <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code>, and <code>&lt;body&gt;</code> to only the attributes it manages from JSX, clearing the one the script set. The page then renders without the attribute, ignoring the value's source of truth.</p>
<p>One way to fix this is to do what you would do without the inline script at all. Read the stored value on the client and apply it, in the component that owns the theme, in a <a href="https://react.dev/reference/react/useLayoutEffect"><code>useLayoutEffect</code></a> that runs <a href="#/docs/app/guides/preventing-flash-before-hydration#why-not-useeffect">before paint</a>:</p>
<pre data-lang='tsx title="app/components/theme-toggle.tsx"'><code>'use client'

import { useLayoutEffect } from 'react'

export function ThemeToggle() {
  // Re-apply after React clears it on the dev remount. This is a no-op in production.
  useLayoutEffect(() =&gt; {
    const theme = localStorage.getItem('theme')
    if (theme) document.documentElement.setAttribute('data-theme', theme)
  }, [])

  function toggle() {
    const next =
      (localStorage.getItem('theme') ?? 'light') === 'dark' ? 'light' : 'dark'
    localStorage.setItem('theme', next)
    document.documentElement.setAttribute('data-theme', next)
  }

  return &lt;button onClick={toggle}&gt;Toggle theme&lt;/button&gt;
}</code></pre>
<h2 id="when-to-use-other-approaches">When to use other approaches</h2>
<p>If the browser can reuse a server-generated value, <a href="#/docs/app/getting-started/server-and-client-components#passing-data-from-server-to-client-components">pass it as a prop</a>. Use an inline script only when the browser-specific value needs to be visible before the first paint.</p>
<table>
<thead>
<tr>
<th>Situation</th>
<th>Approach</th>
</tr>
</thead>
<tbody><tr>
<td>Date depends on request data (cookies, headers)</td>
<td>Use <a href="#/docs/app/api-reference/functions/headers"><code>headers()</code></a> or <a href="#/docs/app/api-reference/functions/cookies"><code>cookies()</code></a> to read request data and format server-side</td>
</tr>
<tr>
<td>Date updates live (countdown timers, clocks)</td>
<td>Use the same initial value on the server and client, then <a href="https://nextjs.org/docs/messages/blocking-prerender-current-time-client#move-into-effect-or-event-handler">update it in an effect</a></td>
</tr>
<tr>
<td>Page is already fully dynamic</td>
<td>Format the date on the server using the <code>Accept-Language</code> header</td>
</tr>
<tr>
<td>Translating content between languages</td>
<td>Use <a href="#/docs/app/guides/internationalization">internationalization</a> with per-locale static builds or dynamic rendering</td>
</tr>
<tr>
<td>Browser-specific content can wait until hydration</td>
<td>Show a <a href="#/docs/app/guides/preventing-flash-before-hydration#rendering-client-specific-content">server-rendered fallback</a></td>
</tr>
<tr>
<td>UI subscribes to a changing browser value, such as network status</td>
<td>Use <a href="https://react.dev/reference/react/useSyncExternalStore#adding-support-for-server-rendering"><code>useSyncExternalStore</code> with a server snapshot</a> so hydration starts with the value the server rendered</td>
</tr>
</tbody></table>
<h3 id="rendering-client-specific-content">Rendering client-specific content</h3>
<p>If a server-formatted date is useful on first paint, show it as the fallback for a <a href="#/docs/app/guides/single-page-applications#rendering-components-only-in-the-browser">browser-only component</a>. Compute the label once on the server:</p>
<pre data-lang='jsx title="app/page.js"'><code>import { LocalDateWithFallback } from '@/app/components/browser-date'

export default function Page() {
  const date = '2026-06-15T18:00:00Z'
  const serverLabel = new Date(date).toLocaleDateString()

  return &lt;LocalDateWithFallback date={date} serverLabel={serverLabel} /&gt;
}</code></pre>
<p>Use that label unchanged in the fallback. The browser formats its own version after <code>use(browser())</code> resolves:</p>
<pre data-lang='jsx title="app/components/browser-date.js"'><code>'use client'

import { Suspense, use } from 'react'
import { browser } from 'react-dom'

function BrowserDate({ date }) {
  use(browser())

  return &lt;time dateTime={date}&gt;{new Date(date).toLocaleDateString()}&lt;/time&gt;
}

export function LocalDateWithFallback({ date, serverLabel }) {
  return (
    &lt;Suspense fallback={&lt;time dateTime={date}&gt;{serverLabel}&lt;/time&gt;}&gt;
      &lt;BrowserDate date={date} /&gt;
    &lt;/Suspense&gt;
  )
}</code></pre>
<p>The date can change when React replaces the fallback. If the browser-formatted date must be visible on first paint, use the <a href="#/docs/app/guides/preventing-flash-before-hydration#fixing-it-with-an-inline-script">inline script</a>. For a component <a href="#/docs/app/guides/lazy-loading#loading-on-interaction">loaded and first rendered after a click</a>, there is no server-rendered content for that component to hydrate.</p>
<h3 id="why-not-useeffect">Why not <code>useEffect</code>?</h3>
<p>React's <a href="https://react.dev/reference/react/useEffect#displaying-different-content-on-the-server-and-the-client">two-pass rendering example</a> uses the same placeholder on the server and during hydration, then updates it in an effect. The user can see the placeholder before the effect runs. Setting state synchronously in the effect also adds a render and triggers <a href="https://react.dev/reference/eslint-plugin-react-hooks/lints/set-state-in-effect"><code>react-hooks/set-state-in-effect</code></a>.</p>
<p><code>useLayoutEffect</code> runs before paint but after hydration. It prevents the flash between hydration and paint, but not the flash between the HTML arriving and React hydrating. On slow connections, the browser paints the server HTML before React has loaded. The inline script runs during HTML <strong>parsing</strong>, before React is involved.</p>
<h3 id="why-not-read-from-headers-or-cookies-at-request-time">Why not read from headers or cookies at request time?</h3>
<p>Reading <code>Accept-Language</code> with <code>await headers()</code> lets the server format per-request. With Cache Components, you can wrap just the date in a Suspense fallback so the rest of the page stays static. But you'd need to show a fallback instead of immediate content, and <code>Accept-Language</code> doesn't include time zone information.</p>
<h2 id="next-steps">Next steps</h2>
<ul>
<li><a href="#/docs/app/api-reference/functions/cookies">Read cookies</a> or <a href="#/docs/app/api-reference/functions/headers">headers</a> when you need to format based on request data.</li>
<li><a href="#/docs/app/guides/internationalization">Configure internationalization</a> for multi-language support.</li>
<li><a href="https://nextjs.org/docs/messages/react-hydration-error">React hydration error</a> for solutions to other common causes of hydration mismatches.</li>
</ul>
`
})
