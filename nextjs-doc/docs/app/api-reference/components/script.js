registerDocument("/docs/app/api-reference/components/script", {
  ko: `<p>이 API 참조는 스크립트 컴포넌트에 사용할 수 있는 <a href="#/docs/app/api-reference/components/script#props">props</a>를 사용하는 방법을 이해하는 데 도움이 될 것입니다. 기능 및 사용의 경우 Optimizing 스크립트 페이지를 참조하십시오. <a href="#/docs/app/guides/scripts">↗ Optimizing Scripts</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import Script from 'next/script'

export default function Dashboard() {
  return (
    &lt;&gt;
      &lt;Script src="https://example.com/script.js" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import Script from 'next/script'

export default function Dashboard() {
  return (
    &lt;&gt;
      &lt;Script src="https://example.com/script.js" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<h2 id="props">속성</h2>
<p>다음은 Script Component에 사용할 수 있는 props의 요약입니다.</p>
<table>
<thead>
<tr>
<th>Prop</th>
<th>예제</th>
<th>타입</th>
<th>필수</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/components/script#src"><code>src</code></a></td>
<td><code>src="http://example.com/script"</code></td>
<td>문자열</td>
<td>inline 스크립트가 사용되지 않는 한 필수</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/script#strategy"><code>strategy</code></a></td>
<td><code>strategy="lazyOnload"</code></td>
<td>문자열</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/script#onload"><code>onLoad</code></a></td>
<td><code>onLoad={onLoadFunc}</code></td>
<td>함수</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/script#onready"><code>onReady</code></a></td>
<td><code>onReady={onReadyFunc}</code></td>
<td>함수</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/script#onerror"><code>onError</code></a></td>
<td><code>onError={onErrorFunc}</code></td>
<td>함수</td>
<td>-</td>
</tr>
</tbody></table>
<h2 id="required-props">필수 프로 버</h2>
<p><code>&lt;Script /&gt;</code> 컴포넌트는 다음과 같은 속성을 요구합니다.</p>
<h3 id="src"><code>src</code></h3>
<p>외부 스크립트의 URL을 지정하는 경로 문자열. 이것은 절대 외부 URL 또는 내부 경로 일 수 있습니다. 인라인 스크립트가 사용되지 않는 한 <code>src</code> 속성이 필요합니다.</p>
<h2 id="optional-props">옵션 프로퍼</h2>
<p><code>&lt;Script /&gt;</code> 컴포넌트는 필요한 그 이상의 추가 속성을 허용합니다.</p>
<h3 id="strategy"><code>strategy</code></h3>
<p>스크립트의 로딩 전략. 사용 될 수있는 4 가지 전략이 있습니다.</p>
<ul>
<li><code>beforeInteractive</code>: Next.js 코드의 앞에 로드 및 어떤 페이지 하이드레이션가 발생하기 전에.</li>
<li><code>afterInteractive</code>: (과태) 짐 일찍 그러나 페이지에 몇몇 hydration 후에 생기십시오.</li>
<li><code>lazyOnload</code>: 브라우저의 idle 시간 동안 로드.</li>
<li><code>worker</code>: (experimental) 웹 <code>worker</code>에 로드.</li>
</ul>
<h3 id="beforeinteractive"><code>beforeInteractive</code></h3>
<p><code>beforeInteractive</code> 전략을 로드하는 스크립트는 서버에서 초기 HTML로 주입되며, Next.js 모듈 이전에 다운로드되어, 명령에 실행됩니다.</p>
<p>이 전략을 정의하는 스크립트는 사전 로드되고 첫 번째 파티 코드 앞에 태칭되지만, 그 실행은 발생시 페이지 하이드레이션를 차단하지 않습니다.</p>
<p><code>beforeInteractive</code> 전략을 가진 스크립트는 <code>app/layout.tsx</code> 또는 <code>app/[locale]/layout.tsx</code>와 같은 루트 레이아웃 내부에 배치되어야하며 전체 사이트 (즉, 스크립트는 애플리케이션에로드 된 서버 측)에 어떤 페이지가로드 될 때로드됩니다. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ root layout</a></p>
<p>이 전략은 가능한 한 빨리 태워야 할 중요한 스크립트에만 사용되어야한다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import Script from 'next/script'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        {children}
        &lt;Script
          src="https://example.com/script.js"
          strategy="beforeInteractive"
        /&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        {children}
        &lt;Script
          src="https://example.com/script.js"
          strategy="beforeInteractive"
        /&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>beforeInteractive</code>과 스크립트는 항상 컴포넌트에 배치되는 곳과 관계없이 HTML 문서의 <code>head</code> 내부에 주입됩니다.</p>
</blockquote>
<blockquote>
<p>알아 두기</p>
<p>이 스크립트는 문서 부하 당 한 번 실행. 클라이언트 측 내비게이션은 <code>/en</code> ~ <code>/fi</code>와 같은 루트 퍼머를 변경하는 것을 포함, 루트 레이아웃이 동일하게 유지되기 때문에, 다시 실행하지 않습니다.</p>
</blockquote>
<p><code>beforeInteractive</code>과 함께 가능한 한 빨리 태워야 할 스크립트의 일부 예는 다음과 같습니다.</p>
<ul>
<li>Bot Detectors</li>
<li>쿠키 동의 관리자</li>
</ul>
<h3 id="afterinteractive"><code>afterInteractive</code></h3>
<p><code>afterInteractive</code> 전략을 사용하는 스크립트는 HTML 클라이언트 측으로 주입되며, 페이지에 몇 가지 (또는 모든) 하이드레이션가 발생합니다. 이것은 스크립트 컴포넌트의 기본 전략이며 가능한 한 빨리로드해야 할 모든 스크립트에 사용되어야하지만 첫 번째 파티 Next.js 코드 전에.</p>
<p><code>afterInteractive</code> 스크립트는 페이지나 레이아웃의 내부에 배치할 수 있으며, 그 페이지(또는 페이지의 그룹)이 브라우저에 열릴 때만 로드 및 실행할 수 있습니다.</p>
<pre data-lang='jsx title="app/page.js"'><code>import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script src="https://example.com/script.js" strategy="afterInteractive" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><code>afterInteractive</code>의 좋은 후보자 인 스크립트의 일부 예는 다음과 같습니다.</p>
<ul>
<li>태그 관리자</li>
<li>Analytics</li>
</ul>
<h3 id="lazyonload"><code>lazyOnload</code></h3>
<p><code>lazyOnload</code> 전략을 사용하는 스크립트는 브라우저의 idle 시간 동안 HTML 클라이언트 측에 주입되며 페이지의 모든 리소스가 fetched 후로드됩니다. 이 전략은 초기에 로드할 필요가 없다는 배경 또는 낮은 우선 스크립트에 사용되어야 합니다.</p>
<p><code>lazyOnload</code> 스크립트는 페이지나 레이아웃의 내부에 배치할 수 있으며, 그 페이지(또는 페이지의 그룹)이 브라우저에 열릴 때만 로드 및 실행할 수 있습니다.</p>
<pre data-lang='jsx title="app/page.js"'><code>import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script src="https://example.com/script.js" strategy="lazyOnload" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>즉시 로드할 필요가 없는 스크립트의 예와 <code>lazyOnload</code>과 함께 fetched 할 수 있습니다.</p>
<ul>
<li>채팅 지원 플러그인</li>
<li>소셜 미디어 위젯</li>
</ul>
<h3 id="worker"><code>worker</code></h3>
<blockquote>
<p><strong>Warning:</strong></p>
<p><code>worker</code> 전략은 아직 안정되지 않고 App Router에서 작동하지 않습니다. 주의와 함께 사용하십시오.</p>
</blockquote>
<p><code>worker</code> 전략을 사용하는 스크립트는 웹 <code>worker</code>에 해제되며, 메인 스레드를 무료로하고 중요한 첫 번째 리소스가 처리된다는 것을 보장합니다. 이 전략은 어떤 스크립트에 사용할 수 있지만, 모든 타사 스크립트를 지원하지 않는 고급 사용 사례입니다.</p>
<p><code>worker</code>을 전략으로 사용하려면 <code>nextScriptWorkers</code> 플래그는 <code>next.config.js</code>에서 활성화해야 합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    nextScriptWorkers: true,
  },
}</code></pre>
<p><code>worker</code> 스크립트는 현재 <code>pages/</code> 디렉터리에 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/home.tsx"'><code>import Script from 'next/script'

export default function Home() {
  return (
    &lt;&gt;
      &lt;Script src="https://example.com/script.js" strategy="worker" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/home.js"'><code>import Script from 'next/script'

export default function Home() {
  return (
    &lt;&gt;
      &lt;Script src="https://example.com/script.js" strategy="worker" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<h3 id="onload"><code>onLoad</code></h3>
<blockquote>
<p><strong>Warning:</strong></p>
<p><code>onLoad</code>는 Server 컴포넌트와 함께 작동하지 않고 클라이언트 컴포넌트에서만 사용할 수 있습니다. 또한, <code>onLoad</code>는 <code>beforeInteractive</code>와 함께 사용할 수 없습니다. 대신 <code>onReady</code>를 사용하여 고려하십시오.</p>
</blockquote>
<p>일부 타사 스크립트는 사용자가 스크립트가 즉시 콘텐츠로 주문하거나 기능을 호출하기 위해 완료 된 후 한 번 JavaScript 코드를 실행하는 데 필요한. <code>afterInteractive</code> 또는 <code>lazyOnload</code>를 로딩 전략으로 로딩하면 <code>onLoad</code> 속성을 사용하여 로드된 후 코드를 실행할 수 있습니다.</p>
<p>라이브러리가 로드된 후 lodash 메소드를 실행하는 예입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script
        src="https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.17.20/lodash.min.js"
        onLoad={() =&gt; {
          console.log(_.sample([1, 2, 3, 4]))
        }}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script
        src="https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.17.20/lodash.min.js"
        onLoad={() =&gt; {
          console.log(_.sample([1, 2, 3, 4]))
        }}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<h3 id="onready"><code>onReady</code></h3>
<blockquote>
<p><strong>Warning:</strong></p>
<p><code>onReady</code>은 서버 컴포넌트와 함께 작동하지 않으며 클라이언트 컴포넌트에서만 사용할 수 있습니다.</p>
</blockquote>
<p>일부 타사 스크립트는 스크립트가 로딩을 완료한 후 JavaScript 코드를 실행해야 하며, 컴포넌트는 마운트된 후(예를 들어 경로 탐색 후). 스크립트의 로드 이벤트가 끝나면 코드를 실행할 수 있습니다. 먼저 로드하고 <code>onReady</code> 속성을 사용하여 각 후속 컴포넌트의 재 마운트 후.</p>
<p>여기에는 컴포넌트가 장착 된 때마다 Google Maps JS를 재 instantiate하는 방법의 예입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import { useRef } from 'react'
import Script from 'next/script'

export default function Page() {
  const mapRef = useRef()

  return (
    &lt;&gt;
      &lt;div ref={mapRef}&gt;&lt;/div&gt;
      &lt;Script
        id="google-maps"
        src="https://maps.googleapis.com/maps/api/js"
        onReady={() =&gt; {
          new google.maps.Map(mapRef.current, {
            center: { lat: -34.397, lng: 150.644 },
            zoom: 8,
          })
        }}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { useRef } from 'react'
import Script from 'next/script'

export default function Page() {
  const mapRef = useRef()

  return (
    &lt;&gt;
      &lt;div ref={mapRef}&gt;&lt;/div&gt;
      &lt;Script
        id="google-maps"
        src="https://maps.googleapis.com/maps/api/js"
        onReady={() =&gt; {
          new google.maps.Map(mapRef.current, {
            center: { lat: -34.397, lng: 150.644 },
            zoom: 8,
          })
        }}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<h3 id="onerror"><code>onError</code></h3>
<blockquote>
<p><strong>Warning:</strong></p>
<p><code>onError</code>은 서버 컴포넌트와 함께 작동하지 않으며 클라이언트 컴포넌트에서만 사용할 수 있습니다. <code>onError</code>은 <code>beforeInteractive</code> 로딩 전략과 함께 사용할 수 없습니다.</p>
</blockquote>
<p>스크립트가 로드될 때 발생할 때 때때로 유용하다. 이 오류는 <code>onError</code> 속성으로 처리 될 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script
        src="https://example.com/script.js"
        onError={(e: Error) =&gt; {
          console.error('Script failed to load', e)
        }}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script
        src="https://example.com/script.js"
        onError={(e) =&gt; {
          console.error('Script failed to load', e)
        }}
      /&gt;
    &lt;/&gt;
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
<td><code>v13.0.0</code></td>
<td><code>beforeInteractive</code> 및 <code>afterInteractive</code>는 <code>app</code>을 지원하도록 수정되었습니다.</td>
</tr>
<tr>
<td><code>v12.2.4</code></td>
<td><code>onReady</code> prop 추가.</td>
</tr>
<tr>
<td><code>v12.2.2</code></td>
<td><code>next/script</code>을 <code>beforeInteractive</code>로 <code>_document</code>에 배치할 수 있습니다.</td>
</tr>
<tr>
<td><code>v11.0.0</code></td>
<td><code>next/script</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>This API reference will help you understand how to use <a href="#/docs/app/api-reference/components/script#props">props</a> available for the Script Component. For features and usage, please see the <a href="#/docs/app/guides/scripts">Optimizing Scripts</a> page.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import Script from 'next/script'

export default function Dashboard() {
  return (
    &lt;&gt;
      &lt;Script src="https://example.com/script.js" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import Script from 'next/script'

export default function Dashboard() {
  return (
    &lt;&gt;
      &lt;Script src="https://example.com/script.js" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<h2 id="props">Props</h2>
<p>Here's a summary of the props available for the Script Component:</p>
<table>
<thead>
<tr>
<th>Prop</th>
<th>Example</th>
<th>Type</th>
<th>Required</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/api-reference/components/script#src"><code>src</code></a></td>
<td><code>src="http://example.com/script"</code></td>
<td>String</td>
<td>Required unless inline script is used</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/script#strategy"><code>strategy</code></a></td>
<td><code>strategy="lazyOnload"</code></td>
<td>String</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/script#onload"><code>onLoad</code></a></td>
<td><code>onLoad={onLoadFunc}</code></td>
<td>Function</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/script#onready"><code>onReady</code></a></td>
<td><code>onReady={onReadyFunc}</code></td>
<td>Function</td>
<td>-</td>
</tr>
<tr>
<td><a href="#/docs/app/api-reference/components/script#onerror"><code>onError</code></a></td>
<td><code>onError={onErrorFunc}</code></td>
<td>Function</td>
<td>-</td>
</tr>
</tbody></table>
<h2 id="required-props">Required Props</h2>
<p>The <code>&lt;Script /&gt;</code> component requires the following properties.</p>
<h3 id="src"><code>src</code></h3>
<p>A path string specifying the URL of an external script. This can be either an absolute external URL or an internal path. The <code>src</code> property is required unless an inline script is used.</p>
<h2 id="optional-props">Optional Props</h2>
<p>The <code>&lt;Script /&gt;</code> component accepts a number of additional properties beyond those which are required.</p>
<h3 id="strategy"><code>strategy</code></h3>
<p>The loading strategy of the script. There are four different strategies that can be used:</p>
<ul>
<li><code>beforeInteractive</code>: Load before any Next.js code and before any page hydration occurs.</li>
<li><code>afterInteractive</code>: (<strong>default</strong>) Load early but after some hydration on the page occurs.</li>
<li><code>lazyOnload</code>: Load during browser idle time.</li>
<li><code>worker</code>: (experimental) Load in a web worker.</li>
</ul>
<h3 id="beforeinteractive"><code>beforeInteractive</code></h3>
<p>Scripts that load with the <code>beforeInteractive</code> strategy are injected into the initial HTML from the server, downloaded before any Next.js module, and executed in the order they are placed.</p>
<p>Scripts denoted with this strategy are preloaded and fetched before any first-party code, but their execution <strong>does not block page hydration from occurring</strong>.</p>
<p>Scripts with the <code>beforeInteractive</code> strategy must be placed inside a <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layout</a>, such as <code>app/layout.tsx</code> or <code>app/[locale]/layout.tsx</code>, and are designed to load scripts that are needed by the entire site (i.e. the script will load when any page in the application has been loaded server-side).</p>
<p><strong>This strategy should only be used for critical scripts that need to be fetched as soon as possible.</strong></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import Script from 'next/script'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        {children}
        &lt;Script
          src="https://example.com/script.js"
          strategy="beforeInteractive"
        /&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        {children}
        &lt;Script
          src="https://example.com/script.js"
          strategy="beforeInteractive"
        /&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Scripts with <code>beforeInteractive</code> will always be injected inside the <code>head</code> of the HTML document regardless of where it's placed in the component.</p>
</blockquote>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>These scripts run once per document load. A client-side navigation does not run them again, including one that only changes a root param, such as <code>/en</code> to <code>/fi</code>, since the root layout stays the same.</p>
</blockquote>
<p>Some examples of scripts that should be fetched as soon as possible with <code>beforeInteractive</code> include:</p>
<ul>
<li>Bot detectors</li>
<li>Cookie consent managers</li>
</ul>
<h3 id="afterinteractive"><code>afterInteractive</code></h3>
<p>Scripts that use the <code>afterInteractive</code> strategy are injected into the HTML client-side and will load after some (or all) hydration occurs on the page. <strong>This is the default strategy</strong> of the Script component and should be used for any script that needs to load as soon as possible but not before any first-party Next.js code.</p>
<p><code>afterInteractive</code> scripts can be placed inside of any page or layout and will only load and execute when that page (or group of pages) is opened in the browser.</p>
<pre data-lang='jsx title="app/page.js"'><code>import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script src="https://example.com/script.js" strategy="afterInteractive" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>Some examples of scripts that are good candidates for <code>afterInteractive</code> include:</p>
<ul>
<li>Tag managers</li>
<li>Analytics</li>
</ul>
<h3 id="lazyonload"><code>lazyOnload</code></h3>
<p>Scripts that use the <code>lazyOnload</code> strategy are injected into the HTML client-side during browser idle time and will load after all resources on the page have been fetched. This strategy should be used for any background or low priority scripts that do not need to load early.</p>
<p><code>lazyOnload</code> scripts can be placed inside of any page or layout and will only load and execute when that page (or group of pages) is opened in the browser.</p>
<pre data-lang='jsx title="app/page.js"'><code>import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script src="https://example.com/script.js" strategy="lazyOnload" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p>Examples of scripts that do not need to load immediately and can be fetched with <code>lazyOnload</code> include:</p>
<ul>
<li>Chat support plugins</li>
<li>Social media widgets</li>
</ul>
<h3 id="worker"><code>worker</code></h3>
<blockquote>
<p><strong>Warning:</strong></p>
<p>The <code>worker</code> strategy is not yet stable and does not yet work with the App Router. Use with caution.</p>
</blockquote>
<p>Scripts that use the <code>worker</code> strategy are off-loaded to a web worker in order to free up the main thread and ensure that only critical, first-party resources are processed on it. While this strategy can be used for any script, it is an advanced use case that is not guaranteed to support all third-party scripts.</p>
<p>To use <code>worker</code> as a strategy, the <code>nextScriptWorkers</code> flag must be enabled in <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    nextScriptWorkers: true,
  },
}</code></pre>
<p><code>worker</code> scripts can <strong>only currently be used in the <code>pages/</code> directory</strong>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/home.tsx"'><code>import Script from 'next/script'

export default function Home() {
  return (
    &lt;&gt;
      &lt;Script src="https://example.com/script.js" strategy="worker" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/home.js"'><code>import Script from 'next/script'

export default function Home() {
  return (
    &lt;&gt;
      &lt;Script src="https://example.com/script.js" strategy="worker" /&gt;
    &lt;/&gt;
  )
}</code></pre>
<h3 id="onload"><code>onLoad</code></h3>
<blockquote>
<p><strong>Warning:</strong></p>
<p><code>onLoad</code> does not yet work with Server Components and can only be used in Client Components. Further, <code>onLoad</code> can't be used with <code>beforeInteractive</code> – consider using <code>onReady</code> instead.</p>
</blockquote>
<p>Some third-party scripts require users to run JavaScript code once after the script has finished loading in order to instantiate content or call a function. If you are loading a script with either <code>afterInteractive</code> or <code>lazyOnload</code> as a loading strategy, you can execute code after it has loaded using the <code>onLoad</code> property.</p>
<p>Here's an example of executing a lodash method only after the library has been loaded.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script
        src="https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.17.20/lodash.min.js"
        onLoad={() =&gt; {
          console.log(_.sample([1, 2, 3, 4]))
        }}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script
        src="https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.17.20/lodash.min.js"
        onLoad={() =&gt; {
          console.log(_.sample([1, 2, 3, 4]))
        }}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<h3 id="onready"><code>onReady</code></h3>
<blockquote>
<p><strong>Warning:</strong></p>
<p><code>onReady</code> does not yet work with Server Components and can only be used in Client Components.</p>
</blockquote>
<p>Some third-party scripts require users to run JavaScript code after the script has finished loading and every time the component is mounted (after a route navigation for example). You can execute code after the script's load event when it first loads and then after every subsequent component re-mount using the <code>onReady</code> property.</p>
<p>Here's an example of how to re-instantiate a Google Maps JS embed every time the component is mounted:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import { useRef } from 'react'
import Script from 'next/script'

export default function Page() {
  const mapRef = useRef()

  return (
    &lt;&gt;
      &lt;div ref={mapRef}&gt;&lt;/div&gt;
      &lt;Script
        id="google-maps"
        src="https://maps.googleapis.com/maps/api/js"
        onReady={() =&gt; {
          new google.maps.Map(mapRef.current, {
            center: { lat: -34.397, lng: 150.644 },
            zoom: 8,
          })
        }}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { useRef } from 'react'
import Script from 'next/script'

export default function Page() {
  const mapRef = useRef()

  return (
    &lt;&gt;
      &lt;div ref={mapRef}&gt;&lt;/div&gt;
      &lt;Script
        id="google-maps"
        src="https://maps.googleapis.com/maps/api/js"
        onReady={() =&gt; {
          new google.maps.Map(mapRef.current, {
            center: { lat: -34.397, lng: 150.644 },
            zoom: 8,
          })
        }}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<h3 id="onerror"><code>onError</code></h3>
<blockquote>
<p><strong>Warning:</strong></p>
<p><code>onError</code> does not yet work with Server Components and can only be used in Client Components. <code>onError</code> cannot be used with the <code>beforeInteractive</code> loading strategy.</p>
</blockquote>
<p>Sometimes it is helpful to catch when a script fails to load. These errors can be handled with the <code>onError</code> property:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script
        src="https://example.com/script.js"
        onError={(e: Error) =&gt; {
          console.error('Script failed to load', e)
        }}
      /&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import Script from 'next/script'

export default function Page() {
  return (
    &lt;&gt;
      &lt;Script
        src="https://example.com/script.js"
        onError={(e) =&gt; {
          console.error('Script failed to load', e)
        }}
      /&gt;
    &lt;/&gt;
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
<td><code>v13.0.0</code></td>
<td><code>beforeInteractive</code> and <code>afterInteractive</code> is modified to support <code>app</code>.</td>
</tr>
<tr>
<td><code>v12.2.4</code></td>
<td><code>onReady</code> prop added.</td>
</tr>
<tr>
<td><code>v12.2.2</code></td>
<td>Allow <code>next/script</code> with <code>beforeInteractive</code> to be placed in <code>_document</code>.</td>
</tr>
<tr>
<td><code>v11.0.0</code></td>
<td><code>next/script</code> introduced.</td>
</tr>
</tbody></table>
`
})
