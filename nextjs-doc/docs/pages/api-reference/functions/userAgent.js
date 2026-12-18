registerDocument("/docs/pages/api-reference/functions/userAgent", {
  ko: `<p><code>userAgent</code> 의 도움자는 추가 속성과 메소드를 사용하여 웹 요청 API를 확장하여 요청에서 사용자 에이전트 객체와 상호 작용합니다. <a href="https://developer.mozilla.org/docs/Web/API/Request">↗ Web Request API</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextRequest, NextResponse, userAgent } from 'next/server'

export function proxy(request: NextRequest) {
  const url = request.nextUrl
  const { device } = userAgent(request)

  // device.type can be: 'mobile', 'tablet', 'console', 'smarttv',
  // 'wearable', 'embedded', or undefined (for desktop browsers)
  const viewport = device.type || 'desktop'

  url.searchParams.set('viewport', viewport)
  return NextResponse.rewrite(url)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse, userAgent } from 'next/server'

export function proxy(request) {
  const url = request.nextUrl
  const { device } = userAgent(request)

  // device.type can be: 'mobile', 'tablet', 'console', 'smarttv',
  // 'wearable', 'embedded', or undefined (for desktop browsers)
  const viewport = device.type || 'desktop'

  url.searchParams.set('viewport', viewport)
  return NextResponse.rewrite(url)
}</code></pre>
<h2 id="isbot"><code>isBot</code></h2>
<p>요청이 알려진 봇에서 나온지 나타내는 불린.</p>
<h2 id="browser"><code>browser</code></h2>
<p>요청에 사용되는 브라우저에 대한 정보를 포함하는 개체.</p>
<ul>
<li><code>name</code>: 브라우저 <code>name</code> 또는 <code>undefined</code>를 나타내는 문자열은 식별할 수 없는 경우입니다.</li>
<li><code>version</code>: 브라우저 <code>version</code> 또는 <code>undefined</code>를 나타내는 문자열.</li>
</ul>
<h2 id="device"><code>device</code></h2>
<p>요청에 사용되는 장치에 대한 정보를 포함하는 객체.</p>
<ul>
<li>모델: 디바이스의 모델을 나타내는 문자열, 또는 <code>undefined</code>.</li>
<li><code>type</code>: <code>console</code>, <code>mobile</code>, <code>tablet</code>, <code>smarttv</code>, <code>wearable</code>, <code>embedded</code>, <code>undefined</code>과 같은 장치의 <code>type</code>를 나타내는 문자열.</li>
<li>공급 업체 : 장치의 공급 업체를 나타내는 문자열, 또는 <code>undefined</code>.</li>
</ul>
<h2 id="engine"><code>engine</code></h2>
<p>브라우저의 엔진에 대한 정보를 포함하는 객체.</p>
<ul>
<li><code>name</code>: 엔진 <code>name</code>을 나타내는 문자열. 가능한 값은 <code>Amaya</code>, <code>Blink</code>, <code>EdgeHTML</code>, <code>Flow</code>, <code>Gecko</code>, <code>Goanna</code>, <code>iCab</code>, <code>KHTML</code>, <code>Links</code>, <code>Lynx</code>, <code>NetFront</code>, <code>NetSurf</code>, <code>Presto</code>, <code>Tasman</code>, <code>Trident</code>, <code>w3m</code>, <code>WebKit</code> 또는 <code>undefined</code>를 포함합니다.</li>
<li><code>version</code>: 엔진 <code>version</code> 또는 <code>undefined</code>를 나타내는 문자열.</li>
</ul>
<h2 id="os"><code>os</code></h2>
<p>운영 시스템에 대한 정보를 포함하는 객체.</p>
<ul>
<li>이름: OS의 이름을 나타내는 문자열, 또는 <code>undefined</code>.</li>
<li>버전: OS의 버전을 나타내는 문자열, 또는 <code>undefined</code>.</li>
</ul>
<h2 id="cpu"><code>cpu</code></h2>
<p>CPU 아키텍처에 대한 정보를 포함하는 개체.</p>
<ul>
<li><code>architecture</code>: CPU의 <code>architecture</code>를 나타내는 문자열. 가능한 값은 <code>68k</code>, <code>amd64</code>, <code>arm</code>, <code>arm64</code>, <code>armhf</code>, <code>avr</code>, <code>ia32</code>, <code>ia64</code>, <code>irix</code>, <code>irix64</code>, <code>mips</code>, <code>mips64</code>, <code>pa-risc</code>, <code>ppc</code>, <code>sparc</code>, <code>sparc64</code> 또는 <code>undefined</code>를 포함합니다</li>
</ul>
`,
  en: `<p>The <code>userAgent</code> helper extends the <a href="https://developer.mozilla.org/docs/Web/API/Request">Web Request API</a> with additional properties and methods to interact with the user agent object from the request.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextRequest, NextResponse, userAgent } from 'next/server'

export function proxy(request: NextRequest) {
  const url = request.nextUrl
  const { device } = userAgent(request)

  // device.type can be: 'mobile', 'tablet', 'console', 'smarttv',
  // 'wearable', 'embedded', or undefined (for desktop browsers)
  const viewport = device.type || 'desktop'

  url.searchParams.set('viewport', viewport)
  return NextResponse.rewrite(url)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse, userAgent } from 'next/server'

export function proxy(request) {
  const url = request.nextUrl
  const { device } = userAgent(request)

  // device.type can be: 'mobile', 'tablet', 'console', 'smarttv',
  // 'wearable', 'embedded', or undefined (for desktop browsers)
  const viewport = device.type || 'desktop'

  url.searchParams.set('viewport', viewport)
  return NextResponse.rewrite(url)
}</code></pre>
<h2 id="isbot"><code>isBot</code></h2>
<p>A boolean indicating whether the request comes from a known bot.</p>
<h2 id="browser"><code>browser</code></h2>
<p>An object containing information about the browser used in the request.</p>
<ul>
<li><code>name</code>: A string representing the browser's name, or <code>undefined</code> if not identifiable.</li>
<li><code>version</code>: A string representing the browser's version, or <code>undefined</code>.</li>
</ul>
<h2 id="device"><code>device</code></h2>
<p>An object containing information about the device used in the request.</p>
<ul>
<li><code>model</code>: A string representing the model of the device, or <code>undefined</code>.</li>
<li><code>type</code>: A string representing the type of the device, such as <code>console</code>, <code>mobile</code>, <code>tablet</code>, <code>smarttv</code>, <code>wearable</code>, <code>embedded</code>, or <code>undefined</code>.</li>
<li><code>vendor</code>: A string representing the vendor of the device, or <code>undefined</code>.</li>
</ul>
<h2 id="engine"><code>engine</code></h2>
<p>An object containing information about the browser's engine.</p>
<ul>
<li><code>name</code>: A string representing the engine's name. Possible values include: <code>Amaya</code>, <code>Blink</code>, <code>EdgeHTML</code>, <code>Flow</code>, <code>Gecko</code>, <code>Goanna</code>, <code>iCab</code>, <code>KHTML</code>, <code>Links</code>, <code>Lynx</code>, <code>NetFront</code>, <code>NetSurf</code>, <code>Presto</code>, <code>Tasman</code>, <code>Trident</code>, <code>w3m</code>, <code>WebKit</code> or <code>undefined</code>.</li>
<li><code>version</code>: A string representing the engine's version, or <code>undefined</code>.</li>
</ul>
<h2 id="os"><code>os</code></h2>
<p>An object containing information about the operating system.</p>
<ul>
<li><code>name</code>: A string representing the name of the OS, or <code>undefined</code>.</li>
<li><code>version</code>: A string representing the version of the OS, or <code>undefined</code>.</li>
</ul>
<h2 id="cpu"><code>cpu</code></h2>
<p>An object containing information about the CPU architecture.</p>
<ul>
<li><code>architecture</code>: A string representing the architecture of the CPU. Possible values include: <code>68k</code>, <code>amd64</code>, <code>arm</code>, <code>arm64</code>, <code>armhf</code>, <code>avr</code>, <code>ia32</code>, <code>ia64</code>, <code>irix</code>, <code>irix64</code>, <code>mips</code>, <code>mips64</code>, <code>pa-risc</code>, <code>ppc</code>, <code>sparc</code>, <code>sparc64</code> or <code>undefined</code></li>
</ul>
`
})
