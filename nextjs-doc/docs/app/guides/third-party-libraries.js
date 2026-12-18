registerDocument("/docs/app/guides/third-party-libraries", {
  ko: `<p><code>@next/third-parties</code>은 차세대 애플리케이션에서 인기있는 타사 라이브러리를로드하는 성능과 개발자 경험을 향상시키는 컴포넌트 및 유틸리티 모음을 제공하는 라이브러리입니다.</p>
<p><code>@next/third-parties</code>이 제공하는 모든 타사 통합은 성능과 사용 편의성을 위해 최적화되었습니다.</p>
<h2 id="getting-started">시작하기</h2>
<p>시작하려면 <code>@next/third-parties</code> 라이브러리를 설치하십시오.</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add @next/third-parties@latest next@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install @next/third-parties@latest next@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add @next/third-parties@latest next@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add @next/third-parties@latest next@latest</code></pre>
<p><code>@next/third-parties</code>은 현재 활성 개발중인 실험 라이브러리입니다. 우리는 최신 또는 캐러리 플래그를 설치하고 있으며, 타사 통합을 추가하는 데 일합니다.</p>
<h2 id="google-third-parties">Google 제 3 부</h2>
<p>Google의 모든 지원된 타사 라이브러리는 <code>@next/third-parties/google</code>에서 가져올 수 있습니다.</p>
<h3 id="google-tag-manager">Google Tag Manager</h3>
<p><code>GoogleTagManager</code> 컴포넌트는 <a href="https://developers.google.com/tag-platform/tag-manager">Google Tag Manager</a> 컨테이너를 페이지에 즉시 사용할 수 있습니다. 기본적으로, 하이드레이션 후 원래 인라인 스크립트를 태우는 것은 페이지에 발생합니다.</p>
<p>모든 루트에 대한 Google Tag Manager를로드하려면 루트 레이아웃에 직접 컴포넌트를 포함하고 GTM 컨테이너 ID에서 패스를 포함합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { GoogleTagManager } from '@next/third-parties/google'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;GoogleTagManager gtmId="GTM-XYZ" /&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { GoogleTagManager } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;GoogleTagManager gtmId="GTM-XYZ" /&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>단일 경로에 대한 Google Tag Manager를로드하려면 페이지 파일에 컴포넌트를 포함하십시오.</p>
<pre data-lang='jsx title="app/page.js"'><code>import { GoogleTagManager } from '@next/third-parties/google'

export default function Page() {
  return &lt;GoogleTagManager gtmId="GTM-XYZ" /&gt;
}</code></pre>
<h4 id="sending-events">Sending 이벤트</h4>
<p><code>sendGTMEvent</code> 함수는 <code>dataLayer</code> 객체를 사용하여 이벤트를 전송하여 페이지의 사용자 상호 작용을 추적하는 데 사용될 수 있습니다. 이 기능을 위해 <code>&lt;GoogleTagManager /&gt;</code> 컴포넌트는 부모 레이아웃, 페이지, 또는 컴포넌트 중 하나에 포함되어야하며, 동일한 파일에서 직접.</p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { sendGTMEvent } from '@next/third-parties/google'

export function EventButton() {
  return (
    &lt;div&gt;
      &lt;button
        onClick={() =&gt; sendGTMEvent({ event: 'buttonClicked', value: 'xyz' })}
      &gt;
        Send Event
      &lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>Tag Manager Developer 문서에 대한 자세한 내용은 기능으로 전달 될 수있는 다른 변수 및 이벤트에 대해 알아 봅니다. <a href="https://developers.google.com/tag-platform/tag-manager/datalayer">↗ developer
documentation</a></p>
<h4 id="server-side-tagging">Server-side Tagging</h4>
<p>서버 측 태그 관리자를 사용하고 태깅 서버에서 <code>gtm.js</code> 스크립트를 제공하면 <code>gtmScriptUrl</code> 옵션을 사용하여 스크립트의 URL을 지정할 수 있습니다.</p>
<h4 id="options">옵션</h4>
<p>Google Tag Manager로 전달할 옵션. 옵션의 전체 목록의 경우 Google Tag Manager docs를 읽으십시오. <a href="https://developers.google.com/tag-platform/tag-manager/datalayer">↗ Google Tag Manager
docs</a></p>
<table>
<thead>
<tr>
<th>이름</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>gtmId</code></td>
<td>필수*</td>
<td>GTM 컨테이너 ID. 보통 <code>GTM-</code>로 시작합니다.</td>
</tr>
<tr>
<td><code>gtmScriptUrl</code></td>
<td>옵션 *</td>
<td>GTM 스크립트 URL. <code>https://www.googletagmanager.com/gtm.js</code>에 기본값.</td>
</tr>
<tr>
<td><code>dataLayer</code></td>
<td>선택 사항</td>
<td>Data layer object to 즉석 컨테이너를 사용하여 즉시 전송합니다.</td>
</tr>
<tr>
<td><code>dataLayerName</code></td>
<td>선택 사항</td>
<td>데이터 레이어의 이름. <code>dataLayer</code>에 기본값.</td>
</tr>
<tr>
<td><code>auth</code></td>
<td>선택 사항</td>
<td>환경 스니펫에 대한 인증 파라미터 (<code>gtm_auth</code>)의 값.</td>
</tr>
<tr>
<td><code>preview</code></td>
<td>선택 사항</td>
<td>시사 파라미터 값(<code>gtm_preview</code>) 환경 스니펫.</td>
</tr>
</tbody></table>
<p>*<code>gtmId</code>는 <code>gtmScriptUrl</code>이 광고주를 위한 Google 태그 게이트웨이를 지원하도록 제공될 때 omitted일 수 있습니다. <a href="https://developers.google.com/tag-platform/tag-manager/gateway/setup-guide?setup=manual">↗ Google tag gateway for advertisers</a></p>
<h3 id="google-analytics">Google Analytics</h3>
<p><code>GoogleAnalytics</code> 컴포넌트는 Google 태그 (<code>gtag.js</code>)를 통해 Google Analytics 4를 페이지에 포함하도록 사용될 수 있습니다. 기본적으로 하이드레이션 후 원본 스크립트를 태칭합니다. <a href="https://developers.google.com/analytics/devguides/collection/ga4">↗ Google Analytics
4</a></p>
<blockquote>
<p><strong>Recommendation:</strong></p>
<p>Google Tag Manager가 이미 애플리케이션에 포함 된 경우 Google Analytics를 사용하여 직접 구성 할 수 있습니다. Google Analytics를 별도 컴포넌트로 포함하십시오. 태그 관리자와 <code>gtag.js</code>의 차이에 대해 더 자세히 알아 보려면 문서에 대한 참조. <a href="https://developers.google.com/analytics/devguides/collection/ga4/tag-options#what-is-gtm">↗ documentation</a></p>
</blockquote>
<p>모든 경로에 대한 Google Analytics를로드하려면 루트 레이아웃에 직접 컴포넌트를 포함하고 측정 ID에 전달하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
      &lt;GoogleAnalytics gaId="G-XYZ" /&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
      &lt;GoogleAnalytics gaId="G-XYZ" /&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>단일 경로에 대한 Google Analytics를로드하려면 페이지 파일에 있는 컴포넌트를 포함하십시오.</p>
<pre data-lang='jsx title="app/page.js"'><code>import { GoogleAnalytics } from '@next/third-parties/google'

export default function Page() {
  return &lt;GoogleAnalytics gaId="G-XYZ" /&gt;
}</code></pre>
<h4 id="sending-events-1">Sending 이벤트</h4>
<p><code>sendGAEvent</code> 함수는 <code>dataLayer</code> 객체를 사용하여 이벤트를 전송하여 페이지의 사용자 상호 작용을 측정하는 데 사용될 수 있습니다. 이 기능을 위해 <code>&lt;GoogleAnalytics /&gt;</code> 컴포넌트는 부모 레이아웃, 페이지, 또는 컴포넌트 중 하나에 포함되어야하며, 동일한 파일에서 직접.</p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { sendGAEvent } from '@next/third-parties/google'

export function EventButton() {
  return (
    &lt;div&gt;
      &lt;button
        onClick={() =&gt; sendGAEvent('event', 'buttonClicked', { value: 'xyz' })}
      &gt;
        Send Event
      &lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>Google Analytics 개발자 문서에 대한 자세한 내용을 보려면 이벤트 매개 변수를 참조하십시오. <a href="https://developers.google.com/analytics/devguides/collection/ga4/event-parameters">↗ developer
documentation</a></p>
<h4 id="tracking-pageviews">Pageviews 추적</h4>
<p>Google Analytics는 브라우저의 역사 상태가 변경될 때 자동으로 페이지를 추적합니다. 즉, 다음의 클라이언트 측 내비게이션이 설정 없이 페이지 뷰 데이터를 보낼 수 있음을 의미합니다.</p>
<p>클라이언트 측 내비게이션이 제대로 측정되도록, “Enhanced Measurement” 속성이 관리자 패널에서 활성화되고 “브라우저 역사 이벤트에 따라 페이지 변경” 체크박스가 선택됩니다. <a href="https://support.google.com/analytics/answer/9216061#enable_disable">↗ “Enhanced
Measurement”</a></p>
<blockquote>
<p><strong>Note:</strong></p>
<p>페이지를 수동으로 전송하기로 결정하면 기본 페이지보기 측정을 비활성화 할 수 있습니다. Google Analytics 개발자 문서에 더 많은 것을 배우기 위해 참조하십시오. <a href="https://developers.google.com/analytics/devguides/collection/ga4/views?client_type=gtag#manual_pageviews">↗ developer
documentation</a></p>
</blockquote>
<h4 id="options-1">옵션</h4>
<p><code>&lt;GoogleAnalytics&gt;</code> 컴포넌트에 전달하는 옵션.</p>
<table>
<thead>
<tr>
<th>이름</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>gaId</code></td>
<td>필수</td>
<td>측정 ID. 보통 <code>G-</code>로 시작합니다. <a href="https://support.google.com/analytics/answer/12270356">↗ measurement ID</a></td>
</tr>
<tr>
<td><code>dataLayerName</code></td>
<td>선택 사항</td>
<td>데이터 레이어의 이름. <code>dataLayer</code>에 기본값.</td>
</tr>
<tr>
<td><code>debugMode</code></td>
<td>선택 사항</td>
<td>Google Analytics 디버그 모드를 활성화합니다. <a href="https://support.google.com/analytics/answer/7201382">↗ debug mode</a></td>
</tr>
<tr>
<td><code>nonce</code></td>
<td>선택 사항</td>
<td>비둘기. <a href="#/docs/app/guides/content-security-policy#nonces">↗ nonce</a></td>
</tr>
</tbody></table>
<h3 id="google-maps-embed">Google Maps Embed</h3>
<p><code>GoogleMapsEmbed</code> 컴포넌트는 Google Maps Embed을 페이지에 추가하는 데 사용할 수 있습니다. 기본적으로 <code>loading</code> 속성을 사용하여 접기 아래 embed를 게으른로드합니다. <a href="https://developers.google.com/maps/documentation/embed/embedding-map">↗ Google Maps
Embed</a></p>
<pre data-lang='jsx title="app/page.js"'><code>import { GoogleMapsEmbed } from '@next/third-parties/google'

export default function Page() {
  return (
    &lt;GoogleMapsEmbed
      apiKey="XYZ"
      height={200}
      width="100%"
      mode="place"
      q="Brooklyn+Bridge,New+York,NY"
    /&gt;
  )
}</code></pre>
<h4 id="options-2">옵션</h4>
<p>Google Maps Embed로 전달할 옵션. 옵션의 전체 목록의 경우 Google Map Embed docs를 읽으십시오. <a href="https://developers.google.com/maps/documentation/embed/embedding-map">↗ Google Map Embed
docs</a></p>
<table>
<thead>
<tr>
<th>이름</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>apiKey</code></td>
<td>필수</td>
<td>api 키.</td>
</tr>
<tr>
<td><code>mode</code></td>
<td>필수</td>
<td><a href="https://developers.google.com/maps/documentation/embed/embedding-map#choosing_map_modes">맵 모드</a></td>
</tr>
<tr>
<td><code>height</code></td>
<td>선택 사항</td>
<td>임의의 높이. <code>auto</code>에 기본값.</td>
</tr>
<tr>
<td><code>width</code></td>
<td>선택 사항</td>
<td>임의의 폭. <code>auto</code>에 기본값.</td>
</tr>
<tr>
<td><code>style</code></td>
<td>선택 사항</td>
<td>iframe에 스타일을 전달합니다.</td>
</tr>
<tr>
<td><code>allowfullscreen</code></td>
<td>선택 사항</td>
<td>특정 맵 부품을 풀 화면으로 이동할 수 있도록 속성.</td>
</tr>
<tr>
<td><code>loading</code></td>
<td>선택 사항</td>
<td>게으른 기본. 당신이 당신의 embed를 알고 있다면 변경을 고려하는 것은 접을 위한다.</td>
</tr>
<tr>
<td><code>q</code></td>
<td>선택 사항</td>
<td>지도 표시 위치를 디테일합니다. 지도 모드에서는 이 필수가 될 수 있습니다.</td>
</tr>
<tr>
<td><code>center</code></td>
<td>선택 사항</td>
<td>지도의 중심을 끄는.</td>
</tr>
<tr>
<td><code>zoom</code></td>
<td>선택 사항</td>
<td>지도의 초기 급상승 수준을 설정합니다.</td>
</tr>
<tr>
<td><code>maptype</code></td>
<td>선택 사항</td>
<td>로드할지도 타일의 유형.</td>
</tr>
<tr>
<td><code>language</code></td>
<td>선택 사항</td>
<td>UI 요소에 사용 하는 언어를 Defines 및 지도 타일에 라벨의 표시.</td>
</tr>
<tr>
<td><code>region</code></td>
<td>선택 사항</td>
<td>지오-정치적 감각을 기반으로 표시하는 적절한 경계와 라벨을 묶습니다.</td>
</tr>
</tbody></table>
<h3 id="youtube-embed">YouTube Embed</h3>
<p><code>YouTubeEmbed</code> 컴포넌트는 YouTube를로드하고 표시하는 데 사용될 수 있습니다. 이 컴포넌트는 후드 아래에 <a href="https://github.com/paulirish/lite-youtube-embed">lite-youtube-embed</a>를 사용하여 더 빠르게로드합니다.</p>
<pre data-lang='jsx title="app/page.js"'><code>import { YouTubeEmbed } from '@next/third-parties/google'

export default function Page() {
  return &lt;YouTubeEmbed videoid="ogfYd705cRs" height={400} params="controls=0" /&gt;
}</code></pre>
<h4 id="options-3">옵션</h4>
<table>
<thead>
<tr>
<th>이름</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>videoid</code></td>
<td>필수</td>
<td>YouTube 동영상 ID.</td>
</tr>
<tr>
<td><code>width</code></td>
<td>선택 사항</td>
<td>비디오 컨테이너의 너비. <code>auto</code>에 기본값</td>
</tr>
<tr>
<td><code>height</code></td>
<td>선택 사항</td>
<td>비디오 컨테이너의 높이. <code>auto</code>에 기본값</td>
</tr>
<tr>
<td><code>playlabel</code></td>
<td>선택 사항</td>
<td>접근성을위한 재생 버튼을위한 시각적으로 숨겨진 라벨.</td>
</tr>
<tr>
<td><code>params</code></td>
<td>선택 사항</td>
<td>여기에 정의 된 비디오 플레이어 패러ms. &lt;br /&gt; 퍼럼은 쿼리 패러임 문자열로 전달됩니다. &lt;br /&gt; Eg : <code>params="controls=0&amp;start=10&amp;end=30"</code> <a href="https://developers.google.com/youtube/player_parameters#Parameters">↗ here</a></td>
</tr>
<tr>
<td><code>style</code></td>
<td>선택 사항</td>
<td>비디오 컨테이너에 스타일을 적용하는 데 사용됩니다.</td>
</tr>
</tbody></table>
`,
  en: `<p><strong><code>@next/third-parties</code></strong> is a library that provides a collection of components and utilities that improve the performance and developer experience of loading popular third-party libraries in your Next.js application.</p>
<p>All third-party integrations provided by <code>@next/third-parties</code> have been optimized for performance and ease of use.</p>
<h2 id="getting-started">Getting Started</h2>
<p>To get started, install the <code>@next/third-parties</code> library:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add @next/third-parties@latest next@latest</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install @next/third-parties@latest next@latest</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add @next/third-parties@latest next@latest</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add @next/third-parties@latest next@latest</code></pre>
<p><code>@next/third-parties</code> is currently an <strong>experimental</strong> library under active development. We recommend installing it with the <strong>latest</strong> or <strong>canary</strong> flags while we work on adding more third-party integrations.</p>
<h2 id="google-third-parties">Google Third-Parties</h2>
<p>All supported third-party libraries from Google can be imported from <code>@next/third-parties/google</code>.</p>
<h3 id="google-tag-manager">Google Tag Manager</h3>
<p>The <code>GoogleTagManager</code> component can be used to instantiate a <a href="https://developers.google.com/tag-platform/tag-manager">Google Tag Manager</a> container to your page. By default, it fetches the original inline script after hydration occurs on the page.</p>
<p>To load Google Tag Manager for all routes, include the component directly in your root layout and pass in your GTM container ID:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { GoogleTagManager } from '@next/third-parties/google'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;GoogleTagManager gtmId="GTM-XYZ" /&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { GoogleTagManager } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;GoogleTagManager gtmId="GTM-XYZ" /&gt;
      &lt;body&gt;{children}&lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>To load Google Tag Manager for a single route, include the component in your page file:</p>
<pre data-lang='jsx title="app/page.js"'><code>import { GoogleTagManager } from '@next/third-parties/google'

export default function Page() {
  return &lt;GoogleTagManager gtmId="GTM-XYZ" /&gt;
}</code></pre>
<h4 id="sending-events">Sending Events</h4>
<p>The <code>sendGTMEvent</code> function can be used to track user interactions on your page by sending events
using the <code>dataLayer</code> object. For this function to work, the <code>&lt;GoogleTagManager /&gt;</code> component must be
included in either a parent layout, page, or component, or directly in the same file.</p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { sendGTMEvent } from '@next/third-parties/google'

export function EventButton() {
  return (
    &lt;div&gt;
      &lt;button
        onClick={() =&gt; sendGTMEvent({ event: 'buttonClicked', value: 'xyz' })}
      &gt;
        Send Event
      &lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>Refer to the Tag Manager <a href="https://developers.google.com/tag-platform/tag-manager/datalayer">developer
documentation</a> to learn about the
different variables and events that can be passed into the function.</p>
<h4 id="server-side-tagging">Server-side Tagging</h4>
<p>If you're using a server-side tag manager and serving <code>gtm.js</code> scripts from your tagging server you can
use <code>gtmScriptUrl</code> option to specify the URL of the script.</p>
<h4 id="options">Options</h4>
<p>Options to pass to the Google Tag Manager. For a full list of options, read the <a href="https://developers.google.com/tag-platform/tag-manager/datalayer">Google Tag Manager
docs</a>.</p>
<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>gtmId</code></td>
<td>Required*</td>
<td>Your GTM container ID. Usually starts with <code>GTM-</code>.</td>
</tr>
<tr>
<td><code>gtmScriptUrl</code></td>
<td>Optional*</td>
<td>GTM script URL. Defaults to <code>https://www.googletagmanager.com/gtm.js</code>.</td>
</tr>
<tr>
<td><code>dataLayer</code></td>
<td>Optional</td>
<td>Data layer object to instantiate the container with.</td>
</tr>
<tr>
<td><code>dataLayerName</code></td>
<td>Optional</td>
<td>Name of the data layer. Defaults to <code>dataLayer</code>.</td>
</tr>
<tr>
<td><code>auth</code></td>
<td>Optional</td>
<td>Value of authentication parameter (<code>gtm_auth</code>) for environment snippets.</td>
</tr>
<tr>
<td><code>preview</code></td>
<td>Optional</td>
<td>Value of preview parameter (<code>gtm_preview</code>) for environment snippets.</td>
</tr>
</tbody></table>
<p>*<code>gtmId</code> can be omitted when <code>gtmScriptUrl</code> is provided to support <a href="https://developers.google.com/tag-platform/tag-manager/gateway/setup-guide?setup=manual">Google tag gateway for advertisers</a>.</p>
<h3 id="google-analytics">Google Analytics</h3>
<p>The <code>GoogleAnalytics</code> component can be used to include <a href="https://developers.google.com/analytics/devguides/collection/ga4">Google Analytics
4</a> to your page via the Google tag
(<code>gtag.js</code>). By default, it fetches the original scripts after hydration occurs on the page.</p>
<blockquote>
<p><strong>Recommendation:</strong></p>
<p>If Google Tag Manager is already included in your application, you can
configure Google Analytics directly using it, rather than including Google Analytics as a separate
component. Refer to the
<a href="https://developers.google.com/analytics/devguides/collection/ga4/tag-options#what-is-gtm">documentation</a>
to learn more about the differences between Tag Manager and <code>gtag.js</code>.</p>
</blockquote>
<p>To load Google Analytics for all routes, include the component directly in your root layout and pass
in your measurement ID:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
      &lt;GoogleAnalytics gaId="G-XYZ" /&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;{children}&lt;/body&gt;
      &lt;GoogleAnalytics gaId="G-XYZ" /&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>To load Google Analytics for a single route, include the component in your page file:</p>
<pre data-lang='jsx title="app/page.js"'><code>import { GoogleAnalytics } from '@next/third-parties/google'

export default function Page() {
  return &lt;GoogleAnalytics gaId="G-XYZ" /&gt;
}</code></pre>
<h4 id="sending-events-1">Sending Events</h4>
<p>The <code>sendGAEvent</code> function can be used to measure user interactions on your page by sending events
using the <code>dataLayer</code> object. For this function to work, the <code>&lt;GoogleAnalytics /&gt;</code> component must be
included in either a parent layout, page, or component, or directly in the same file.</p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { sendGAEvent } from '@next/third-parties/google'

export function EventButton() {
  return (
    &lt;div&gt;
      &lt;button
        onClick={() =&gt; sendGAEvent('event', 'buttonClicked', { value: 'xyz' })}
      &gt;
        Send Event
      &lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>Refer to the Google Analytics <a href="https://developers.google.com/analytics/devguides/collection/ga4/event-parameters">developer
documentation</a> to learn
more about event parameters.</p>
<h4 id="tracking-pageviews">Tracking Pageviews</h4>
<p>Google Analytics automatically tracks pageviews when the browser history state changes. This means
that client-side navigations between Next.js routes will send pageview data without any configuration.</p>
<p>To ensure that client-side navigations are being measured correctly, verify that the <a href="https://support.google.com/analytics/answer/9216061#enable_disable"><em>“Enhanced
Measurement”</em></a> property is
enabled in your Admin panel and the <em>“Page changes based on browser history events”</em> checkbox is
selected.</p>
<blockquote>
<p><strong>Note:</strong></p>
<p>If you decide to manually send pageview events, make sure to disable the default
pageview measurement to avoid having duplicate data. Refer to the Google Analytics <a href="https://developers.google.com/analytics/devguides/collection/ga4/views?client_type=gtag#manual_pageviews">developer
documentation</a>
to learn more.</p>
</blockquote>
<h4 id="options-1">Options</h4>
<p>Options to pass to the <code>&lt;GoogleAnalytics&gt;</code> component.</p>
<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>gaId</code></td>
<td>Required</td>
<td>Your <a href="https://support.google.com/analytics/answer/12270356">measurement ID</a>. Usually starts with <code>G-</code>.</td>
</tr>
<tr>
<td><code>dataLayerName</code></td>
<td>Optional</td>
<td>Name of the data layer. Defaults to <code>dataLayer</code>.</td>
</tr>
<tr>
<td><code>debugMode</code></td>
<td>Optional</td>
<td>Enable Google Analytics <a href="https://support.google.com/analytics/answer/7201382">debug mode</a>.</td>
</tr>
<tr>
<td><code>nonce</code></td>
<td>Optional</td>
<td>A <a href="#/docs/app/guides/content-security-policy#nonces">nonce</a>.</td>
</tr>
</tbody></table>
<h3 id="google-maps-embed">Google Maps Embed</h3>
<p>The <code>GoogleMapsEmbed</code> component can be used to add a <a href="https://developers.google.com/maps/documentation/embed/embedding-map">Google Maps
Embed</a> to your page. By
default, it uses the <code>loading</code> attribute to lazy-load the embed below the fold.</p>
<pre data-lang='jsx title="app/page.js"'><code>import { GoogleMapsEmbed } from '@next/third-parties/google'

export default function Page() {
  return (
    &lt;GoogleMapsEmbed
      apiKey="XYZ"
      height={200}
      width="100%"
      mode="place"
      q="Brooklyn+Bridge,New+York,NY"
    /&gt;
  )
}</code></pre>
<h4 id="options-2">Options</h4>
<p>Options to pass to the Google Maps Embed. For a full list of options, read the <a href="https://developers.google.com/maps/documentation/embed/embedding-map">Google Map Embed
docs</a>.</p>
<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>apiKey</code></td>
<td>Required</td>
<td>Your api key.</td>
</tr>
<tr>
<td><code>mode</code></td>
<td>Required</td>
<td><a href="https://developers.google.com/maps/documentation/embed/embedding-map#choosing_map_modes">Map mode</a></td>
</tr>
<tr>
<td><code>height</code></td>
<td>Optional</td>
<td>Height of the embed. Defaults to <code>auto</code>.</td>
</tr>
<tr>
<td><code>width</code></td>
<td>Optional</td>
<td>Width of the embed. Defaults to <code>auto</code>.</td>
</tr>
<tr>
<td><code>style</code></td>
<td>Optional</td>
<td>Pass styles to the iframe.</td>
</tr>
<tr>
<td><code>allowfullscreen</code></td>
<td>Optional</td>
<td>Property to allow certain map parts to go full screen.</td>
</tr>
<tr>
<td><code>loading</code></td>
<td>Optional</td>
<td>Defaults to lazy. Consider changing if you know your embed will be above the fold.</td>
</tr>
<tr>
<td><code>q</code></td>
<td>Optional</td>
<td>Defines map marker location. <em>This may be required depending on the map mode</em>.</td>
</tr>
<tr>
<td><code>center</code></td>
<td>Optional</td>
<td>Defines the center of the map view.</td>
</tr>
<tr>
<td><code>zoom</code></td>
<td>Optional</td>
<td>Sets initial zoom level of the map.</td>
</tr>
<tr>
<td><code>maptype</code></td>
<td>Optional</td>
<td>Defines type of map tiles to load.</td>
</tr>
<tr>
<td><code>language</code></td>
<td>Optional</td>
<td>Defines the language to use for UI elements and for the display of labels on map tiles.</td>
</tr>
<tr>
<td><code>region</code></td>
<td>Optional</td>
<td>Defines the appropriate borders and labels to display, based on geo-political sensitivities.</td>
</tr>
</tbody></table>
<h3 id="youtube-embed">YouTube Embed</h3>
<p>The <code>YouTubeEmbed</code> component can be used to load and display a YouTube embed. This component loads
faster by using <a href="https://github.com/paulirish/lite-youtube-embed"><code>lite-youtube-embed</code></a> under the
hood.</p>
<pre data-lang='jsx title="app/page.js"'><code>import { YouTubeEmbed } from '@next/third-parties/google'

export default function Page() {
  return &lt;YouTubeEmbed videoid="ogfYd705cRs" height={400} params="controls=0" /&gt;
}</code></pre>
<h4 id="options-3">Options</h4>
<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>videoid</code></td>
<td>Required</td>
<td>YouTube video id.</td>
</tr>
<tr>
<td><code>width</code></td>
<td>Optional</td>
<td>Width of the video container. Defaults to <code>auto</code></td>
</tr>
<tr>
<td><code>height</code></td>
<td>Optional</td>
<td>Height of the video container. Defaults to <code>auto</code></td>
</tr>
<tr>
<td><code>playlabel</code></td>
<td>Optional</td>
<td>A visually hidden label for the play button for accessibility.</td>
</tr>
<tr>
<td><code>params</code></td>
<td>Optional</td>
<td>The video player params defined <a href="https://developers.google.com/youtube/player_parameters#Parameters">here</a>. &lt;br /&gt; Params are passed as a query param string. &lt;br /&gt; Eg: <code>params="controls=0&amp;start=10&amp;end=30"</code></td>
</tr>
<tr>
<td><code>style</code></td>
<td>Optional</td>
<td>Used to apply styles to the video container.</td>
</tr>
</tbody></table>
`
})
