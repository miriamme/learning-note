registerDocument("/docs/pages/api-reference/config/next-config-js/devIndicators", {
  ko: `<p><code>devIndicators</code>을 <code>next.config</code>에서 사용해서 Next.js 개발 지표의 초기 위치를 설정하거나 idle을 숨깁니다.</p>
<p>DevTools를 열고, 지표를 이동하고, 진단 배지를 붕괴시키는 Next.js DevTools 가이드를 참조하십시오. <a href="#/docs/app/guides/devtools">↗ Next.js DevTools guide</a></p>
<h2 id="position">(주)</h2>
<p><code>devIndicators.position</code>을 <code>next.config.ts</code>로 설정하여 초기 지표가 나타나는지를 선택합니다. 기본값은 <code>bottom-left</code>입니다.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  devIndicators: {
    position: 'bottom-right', // 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right'
  },
}

export default nextConfig</code></pre>
<p>브라우저의 모서리를 변경하려면 배지를 드래그하거나 위치 선호도를 사용합니다. <a href="#/docs/app/guides/devtools#position">↗ Position preference</a></p>
<h2 id="hide-the-indicator">표시를 숨기기</h2>
<p>유휴 표시기를 숨기려면 <code>devIndicators</code>을 <code>false</code>로 설정하십시오. 오류, 실행 시간 오류 및 통찰력은 여전히 나타나고 진단 배지를 볼 때마다 DevTools 메뉴를 열 수 있습니다. 브라우저에서 일시적으로 표시를 숨기려면, Preferences에서 <a href="#/docs/app/guides/devtools#show-indicator">표시 표시 표시</a>기를 사용하십시오.</p>
<pre data-lang='ts title="next.config.ts"'><code>const nextConfig: NextConfig = {
  devIndicators: false,
}

export default nextConfig</code></pre>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="indicator-not-marking-a-route-as-static">표시는 정적으로 경로를 표시하지 않습니다</h3>
<p>Static/Dynamic Label의 DevTools의 루트 정보를 참조하고 Cache Components에 어떻게 의존하는지 알아보십시오. <a href="#/docs/app/guides/devtools#route-information">↗ Route information in DevTools</a></p>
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
<td><code>appIsrStatus</code>, <code>buildActivity</code> 및 <code>buildActivityPosition</code> 옵션이 제거되었습니다.</td>
</tr>
<tr>
<td><code>v15.2.0</code></td>
<td>새로운 <code>position</code> 옵션으로 화면 표시기를 개선했습니다. <code>appIsrStatus</code>, <code>buildActivity</code> 및 <code>buildActivityPosition</code> 옵션이 나타났습니다.</td>
</tr>
<tr>
<td><code>v15.0.0</code></td>
<td><code>appIsrStatus</code> 옵션에 추가된 정적 온 스크린 표시기.</td>
</tr>
</tbody></table>
`,
  en: `<p>Use <code>devIndicators</code> in <code>next.config</code> to set the initial position of the Next.js development indicator or hide it when idle.</p>
<p>See the <a href="#/docs/app/guides/devtools">Next.js DevTools guide</a> to open DevTools, move the indicator, and collapse diagnostic badges.</p>
<h2 id="position">Position</h2>
<p>Set <code>devIndicators.position</code> in <code>next.config.ts</code> to choose where the indicator initially appears. The default is <code>bottom-left</code>.</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  devIndicators: {
    position: 'bottom-right', // 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right'
  },
}

export default nextConfig</code></pre>
<p>To change corners in the browser, drag the badge or use the <a href="#/docs/app/guides/devtools#position">Position preference</a>.</p>
<h2 id="hide-the-indicator">Hide the indicator</h2>
<p>To hide the idle indicator, set <code>devIndicators</code> to <code>false</code>. Compile errors, runtime errors, and Insights still appear, and you can open the DevTools menu whenever a diagnostic badge is visible. To hide the indicator temporarily from the browser, use <a href="#/docs/app/guides/devtools#show-indicator">Show indicator</a> in Preferences.</p>
<pre data-lang='ts title="next.config.ts"'><code>const nextConfig: NextConfig = {
  devIndicators: false,
}

export default nextConfig</code></pre>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="indicator-not-marking-a-route-as-static">Indicator not marking a route as static</h3>
<p>See <a href="#/docs/app/guides/devtools#route-information">Route information in DevTools</a> for the Static/Dynamic label and how it relates to Cache Components.</p>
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
<td><code>appIsrStatus</code>, <code>buildActivity</code>, and <code>buildActivityPosition</code> options have been removed.</td>
</tr>
<tr>
<td><code>v15.2.0</code></td>
<td>Improved on-screen indicator with new <code>position</code> option. <code>appIsrStatus</code>, <code>buildActivity</code>, and <code>buildActivityPosition</code> options have been deprecated.</td>
</tr>
<tr>
<td><code>v15.0.0</code></td>
<td>Static on-screen indicator added with <code>appIsrStatus</code> option.</td>
</tr>
</tbody></table>
`
})
