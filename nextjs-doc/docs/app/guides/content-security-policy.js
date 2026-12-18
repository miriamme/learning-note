registerDocument("/docs/app/guides/content-security-policy", {
  ko: `<p><a href="https://developer.mozilla.org/docs/Web/HTTP/CSP">Content Security Policy (CSP)</a>는 크로스 사이트 스크립트 (XSS), clickjacking 및 기타 코드 주입 공격과 같은 다양한 보안 위협에 대한 Next.js 애플리케이션을 감시하는 것이 중요합니다.</p>
<p>CSP를 사용함으로써 개발자는 콘텐츠 소스, 스크립트, 스타일 시트, 이미지, 글꼴, 객체, 미디어 (audio, 비디오), iframes 및 더 많은 것을 허용하는 근원이 허용하는 것을 지정할 수 있습니다.</p>
<p>예제</p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-strict-csp">Strict CSP</a></li>
</ul>
<h2 id="nonces">Nonces</h2>
<p>비례는 한 번의 사용으로 만든 문자의 독특하고 무작위 문자열입니다. CSP와 함께 사용되며, 특정 인라인 스크립트 또는 스타일을 실행할 수 있습니다. 엄격한 CSP 지침을 우회합니다. <a href="https://developer.mozilla.org/docs/Web/HTML/Global_attributes/nonce">↗ nonce</a></p>
<h3 id="why-use-a-nonce">왜 비인가?</h3>
<p>CSP는 공격을 방지하기 위해 인라인 및 외부 스크립트를 모두 차단할 수 있습니다. 비례는 비례 값이 일치하는 경우에만 실행할 수 있는 특정 스크립트를 안전하게 허용하도록 합니다.</p>
<p>공격자가 페이지를로드하려는 경우, 그들은 비례 값을 추측해야 합니다. 즉, 비례가 모든 요청에 대해 예측할 수 없으며 독특해야 합니다.</p>
<h3 id="adding-a-nonce-with-proxy">프록시로 비추기</h3>
<p><a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>는 헤더를 추가하고 페이지를 렌더링하기 전에 nonces를 생성 할 수 있습니다.</p>
<p>페이지가 보정된 때마다 신선한 비가 생성되어야 합니다. 이것은 당신이 정해진을 추가하기 위해 동적 렌더링을 사용해야 하는 것을 의미합니다. <a href="#/docs/app/glossary#dynamic-rendering">↗ dynamic rendering</a></p>
<p>예를 들어</p>
<blockquote>
<p>알아 두기</p>
<p>개발에서 React는 <code>eval</code>를 사용하여 브라우저의 서버 측 오류 스택을 재구성하는 것과 같은 향상된 디버깅 정보를 제공하기 위해 <code>'unsafe-eval'</code>이 필요합니다. <code>unsafe-eval</code>는 생산을 위해 요구되지 않습니다. Neither React 또는 Next.js는 기본적으로 생산에서 <code>eval</code>를 사용합니다.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextRequest, NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64')
  const isDev = process.env.NODE_ENV === 'development'
  const cspHeader = \`
    default-src 'self';
    script-src 'self' 'nonce-\${nonce}' 'strict-dynamic'\${isDev ? " 'unsafe-eval'" : ''};
    style-src 'self' 'nonce-\${nonce}';
    img-src 'self' blob: data:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
\`
  // Replace newline characters and spaces
  const contentSecurityPolicyHeaderValue = cspHeader
    .replace(/\\s{2,}/g, ' ')
    .trim()

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-nonce', nonce)

  requestHeaders.set(
    'Content-Security-Policy',
    contentSecurityPolicyHeaderValue
  )

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
  response.headers.set(
    'Content-Security-Policy',
    contentSecurityPolicyHeaderValue
  )

  return response
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

export function proxy(request) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64')
  const isDev = process.env.NODE_ENV === 'development'
  const cspHeader = \`
    default-src 'self';
    script-src 'self' 'nonce-\${nonce}' 'strict-dynamic'\${isDev ? " 'unsafe-eval'" : ''};
    style-src 'self' 'nonce-\${nonce}';
    img-src 'self' blob: data:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
\`
  // Replace newline characters and spaces
  const contentSecurityPolicyHeaderValue = cspHeader
    .replace(/\\s{2,}/g, ' ')
    .trim()

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-nonce', nonce)
  requestHeaders.set(
    'Content-Security-Policy',
    contentSecurityPolicyHeaderValue
  )

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
  response.headers.set(
    'Content-Security-Policy',
    contentSecurityPolicyHeaderValue
  )

  return response
}</code></pre>
<p>기본적으로 프록시는 모든 요청에 실행됩니다. <a href="#/docs/app/api-reference/file-conventions/proxy#matcher">matcher</a>을 사용하여 특정 경로에 Proxy를 필터링할 수 있습니다.</p>
<p>CSP 헤더가 필요하지 않은 정적 자산과 일치 prefetches (다음 / 링크에서) 및 CSP 헤더가 필요하지 않은 정적 자산을 무시하는 것이 좋습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    {
      source: '/((?!api|_next/static|_next/image|favicon.ico).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    {
      source: '/((?!api|_next/static|_next/image|favicon.ico).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
}</code></pre>
<h3 id="how-nonces-work-in-nextjs">Next.js에서 온스 작업</h3>
<p>비를 사용하려면, 페이지는 동적 렌더링해야 합니다. 다음은 Next.js가 요청시 CSP 헤더를 기반으로 서버 측 렌더링 중에 nonces를 적용하기 때문에 입니다. 정적 페이지는 빌드 시간에 생성되며, 요청이나 응답 헤더가 존재하지 않는 경우, nonce는 주사할 수 없습니다.</p>
<p>nonce가 동적 렌더링 된 페이지에서 작동하는 방법 :</p>
<ol>
<li>프록시는 비례를 생성합니다. 프록시는 요청을 위해 고유한 비례를 만들고 <code>Content-Security-Policy</code> 헤더에 추가하고, 사용자 정의 <code>x-nonce</code> 헤더에 설정합니다.</li>
<li>Next.js는 비를 추출합니다. 렌더링 중, Next.js는 <code>Content-Security-Policy</code> 헤더를 파고 <code>'nonce-{value}'</code> 패턴을 사용하여 비를 추출합니다.</li>
<li>Nonce는 자동으로 적용됩니다 : Next.js는 비가 붙습니다.<ul>
<li>Framework 스크립트 (React, Next.js 실행 시간)</li>
<li>Page-specific JavaScript 번들</li>
<li>다음의 스타일의 및 스크립트 생성 Next.js</li>
<li><code>nonce</code> prop을 이용한 <code>&lt;Script&gt;</code> 컴포넌트</li>
</ul>
</li>
</ol>
<p>이 자동 행동 때문에, 당신은 수동으로 각 태그에 비례를 추가 할 필요가 없습니다.</p>
<h3 id="forcing-dynamic-rendering">동적 렌더링을 강제</h3>
<p>아무런 상태를 사용한다면, 페이지를 동적 렌더링으로 선택해야 할 수도 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { connection } from 'next/server'

export default async function Page() {
  // wait for an incoming request to render this page
  await connection()
  // Your page content
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.jsx"'><code>import { connection } from 'next/server'

export default async function Page() {
  // wait for an incoming request to render this page
  await connection()
  // Your page content
}</code></pre>
<h3 id="reading-the-nonce">비오는 길</h3>
<p><a href="#/docs/app/api-reference/functions/headers">headers</a>을 사용하여 <a href="#/docs/app/getting-started/server-and-client-components">Server Component</a>에서 비례를 읽을 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { headers } from 'next/headers'
import Script from 'next/script'

export default async function Page() {
  const nonce = (await headers()).get('x-nonce')

  return (
    &lt;Script
      src="https://www.googletagmanager.com/gtag/js"
      strategy="afterInteractive"
      nonce={nonce}
    /&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.jsx"'><code>import { headers } from 'next/headers'
import Script from 'next/script'

export default async function Page() {
  const nonce = (await headers()).get('x-nonce')

  return (
    &lt;Script
      src="https://www.googletagmanager.com/gtag/js"
      strategy="afterInteractive"
      nonce={nonce}
    /&gt;
  )
}</code></pre>
<h2 id="static-vs-dynamic-rendering-with-csp">CSP와 동적 렌더링을 위한 Static vs Dynamic Rendering</h2>
<p>nonces를 사용하여 Next.js 애플리케이션이 렌더링하는 방법에 대한 중요한 의미가 있습니다.</p>
<h3 id="dynamic-rendering-requirement">Dynamic Rendering Requirement</h3>
<p>CSP에서 온스를 사용할 때 모든 페이지는 동적 렌더링되어야합니다. 이 수단은 다음과 같습니다.</p>
<ul>
<li>페이지는 성공적으로 구축하지만 동적 렌더링을 위해 제대로 구성되지 않는 경우 실행 시간 오류가 발생할 수 있습니다</li>
<li>각 요청은 새로운 비례로 신선한 페이지를 생성합니다.</li>
<li>정적 최적화 및 Incremental 정적 재생 (ISR)은 비활성화</li>
<li>페이지는 추가 구성 없이 CDNs에 의해 캐시될 수 없습니다</li>
<li>Partial Prerendering (PPR)은 정적 쉘 스크립트가 비례에 접근하지 못했기 때문에 비표준 CSP와 호환이 됩니다.</li>
</ul>
<h3 id="performance-implications">성능의 영향</h3>
<p>동적 렌더링에 정적의 이동 성능에 영향을 미치는:</p>
<ul>
<li>슬로우너 초기 페이지로드 : 페이지는 각 요청에 따라 생성되어야합니다.</li>
<li>증가된 서버 부하: 각 요구는 서버 측 연출을 요구합니다</li>
<li>CDN 캐싱 없음: 동적 페이지는 기본적으로 가장자리에 캐시 할 수 없습니다</li>
<li>더 높은 호스팅 비용: 동적 렌더링에 필요한 서버 리소스</li>
</ul>
<h3 id="when-to-use-nonces">아무런 상태를 사용할 때</h3>
<p>다음을 고려하십시오:</p>
<ul>
<li>당신은 prohibit <code>'unsafe-inline'</code>의 엄격한 보안 요구 사항이 있습니다.</li>
<li>귀하의 애플리케이션은 민감한 데이터를 처리</li>
<li>다른 사람을 막는 동안 특정 인라인 스크립트를 허용해야 합니다.</li>
<li>규정 준수 요구 사항 위임 엄격한 CSP</li>
</ul>
<h2 id="without-nonces">Nonces없이</h2>
<p>아무런 아무런도 요구하지 않는 신청을 위해, 당신은 당신의 <a href="#/docs/app/api-reference/config/next-config-js">next.config.js</a> 파일에서 CSP 우두머리를 직접 놓을 수 있습니다:</p>
<pre data-lang='js title="next.config.js"'><code>const isDev = process.env.NODE_ENV === 'development'

const cspHeader = \`
    default-src 'self';
    script-src 'self' 'unsafe-inline'\${isDev ? " 'unsafe-eval'" : ''};
    style-src 'self' 'unsafe-inline';
    img-src 'self' blob: data:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
\`

module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader.replace(/\\n/g, ''),
          },
        ],
      },
    ]
  },
}</code></pre>
<h2 id="subresource-integrity-experimental">Subresource Integrity (Experimental)</h2>
<p>Next.js는 Subresource Integrity (SRI)를 사용하여 해시 기반 CSP에 대한 실험적 지원을 제공합니다. 이 접근법은 여전히 엄격한 CSP를 가지고있는 동안 정적 생성을 유지할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>이 기능은 App Router 애플리케이션에서 실험 및 사용 가능합니다.</p>
</blockquote>
<h3 id="how-sri-works">SRI가 어떻게 작동했는지</h3>
<p>nonces를 사용하되, SRI는 자바스크립트 파일의 암호화 해시를 빌드 시간에 생성합니다. 이 해시에는 스크립트 태그에 <code>integrity</code> 속성이 추가되어 브라우저가 transit 중 수정되지 않은 것을 확인 할 수 있습니다.</p>
<h3 id="enabling-sri">SRI를 활성화</h3>
<p><code>next.config.js</code> 실험 SRI 구성 추가:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    sri: {
      algorithm: 'sha256', // or 'sha384' or 'sha512'
    },
  },
}

module.exports = nextConfig</code></pre>
<h3 id="csp-configuration-with-sri">SRI와 CSP 구성</h3>
<p>SRI가 활성화되면 기존 CSP 정책을 계속 사용할 수 있습니다. SRI는 <code>integrity</code> 속성을 자산에 추가하여 독립적으로 작동합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>동적 렌더링 시나리오의 경우, SRI 무결성 속성과 비표준 CSP 접근을 결합하면 프록시로 정온을 생성 할 수 있습니다.</p>
</blockquote>
<pre data-lang='js title="next.config.js"'><code>const isDev = process.env.NODE_ENV === 'development'

const cspHeader = \`
    default-src 'self';
    script-src 'self'\${isDev ? " 'unsafe-eval'" : ''};
    style-src 'self';
    img-src 'self' blob: data:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
\`

module.exports = {
  experimental: {
    sri: {
      algorithm: 'sha256',
    },
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader.replace(/\\n/g, ''),
          },
        ],
      },
    ]
  },
}</code></pre>
<h3 id="benefits-of-sri-over-nonces">온스에 SRI의 이점</h3>
<ul>
<li>정체되는 발생: 페이지는 statically 생성되고 캐시될 수 있습니다</li>
<li>CDN 호환성: CDN 캐싱과 정적 페이지 작업</li>
<li>더 나은 성능: 각 요청에 필요한 서버 측 연출 없음</li>
<li>Build-time security: Hashes는 빌드 시간에 생성되며, 무결성을 보장합니다.</li>
</ul>
<h3 id="limitations-of-sri">SRI의 한계</h3>
<ul>
<li>실험 : 기능 변경 또는 제거 될 수 있습니다.</li>
<li>App Router 만: Pages Router에서 지원되지 않음</li>
<li>Build-time only: 동적 생성된 스크립트를 처리할 수 없습니다.</li>
</ul>
<h2 id="development-vs-production-considerations">개발 vs 생산 고려사항</h2>
<p>CSP 구현은 개발 및 생산 환경과 다릅니다.</p>
<h3 id="development-environment">개발 환경</h3>
<p>개발에서 React는 <code>eval</code>을 사용하여 서버 측 오류 스택을 재구성하여 서버에서 오류가 발생한 오류가 발생하게 됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64')
  const isDev = process.env.NODE_ENV === 'development'

  const cspHeader = \`
    default-src 'self';
    script-src 'self' 'nonce-\${nonce}' 'strict-dynamic' \${isDev ? "'unsafe-eval'" : ''};
    style-src 'self' \${isDev ? "'unsafe-inline'" : \`'nonce-\${nonce}'\`};
    img-src 'self' blob: data:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
\`

  // Rest of proxy implementation
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>export function proxy(request) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64')
  const isDev = process.env.NODE_ENV === 'development'

  const cspHeader = \`
    default-src 'self';
    script-src 'self' 'nonce-\${nonce}' 'strict-dynamic' \${isDev ? "'unsafe-eval'" : ''};
    style-src 'self' \${isDev ? "'unsafe-inline'" : \`'nonce-\${nonce}'\`};
    img-src 'self' blob: data:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
\`

  // Rest of proxy implementation
}</code></pre>
<h3 id="production-deployment">Production Deployment</h3>
<p>생산에 있는 일반적인 문제점:</p>
<ul>
<li>적용되지 않은 지점: 필요한 모든 경로에서 프록시 실행을 보장</li>
<li>고정 자산 차단: CSP를 검증하면 Next.js static 자산을 허용</li>
<li>제 3자 스크립트: CSP 정책에 필요한 도메인 추가</li>
</ul>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="third-party-scripts">제 3 자 스크립트</h3>
<p>CSP와 타사 스크립트를 사용할 때:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { GoogleTagManager } from '@next/third-parties/google'
import { headers } from 'next/headers'

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const nonce = (await headers()).get('x-nonce')

  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        {children}
        &lt;GoogleTagManager gtmId="GTM-XYZ" nonce={nonce} /&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.jsx"'><code>import { GoogleTagManager } from '@next/third-parties/google'
import { headers } from 'next/headers'

export default async function RootLayout({ children }) {
  const nonce = (await headers()).get('x-nonce')

  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        {children}
        &lt;GoogleTagManager gtmId="GTM-XYZ" nonce={nonce} /&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>CSP를 업데이트하여 타사 도메인을 허용하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>const cspHeader = \`
  default-src 'self';
  script-src 'self' 'nonce-\${nonce}' 'strict-dynamic' https://www.googletagmanager.com;
  connect-src 'self' https://www.google-analytics.com;
  img-src 'self' data: https://www.google-analytics.com;
\`</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>const cspHeader = \`
  default-src 'self';
  script-src 'self' 'nonce-\${nonce}' 'strict-dynamic' https://www.googletagmanager.com;
  connect-src 'self' https://www.google-analytics.com;
  img-src 'self' data: https://www.google-analytics.com;
\`</code></pre>
<h3 id="common-csp-violations">Common CSP Violations</h3>
<ol>
<li>인라인 스타일: CSS-in-JS 라이브러리를 사용하여 외부 파일에 정해진 스타일을 지원</li>
<li>동적 가져오기: 동적 가져오기을 보장하는 것은 스크립트-src 정책에서 허용됩니다.</li>
<li>WebAssembly: WebAssembly를 사용하는 경우 <code>'wasm-unsafe-eval'</code> 추가</li>
<li>서비스 노동자: 서비스 노동자 스크립트에 적합한 정책을 추가</li>
</ol>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.2.0</code></td>
<td>Turbopack에 추가된 Experimental SRI 지원</td>
</tr>
<tr>
<td><code>v14.0.0</code></td>
<td>해시 기반 CSP에 추가된 실험 SRI 지원</td>
</tr>
<tr>
<td><code>v13.4.20</code></td>
<td>적절한 비례 취급 및 CSP 헤더 파싱에 대한 권장.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/proxy">proxy.js</a>: proxy.js 파일에 대한 API 참조.</li>
<li>헤더: 헤더 함수의 API 참조. <a href="#/docs/app/api-reference/functions/headers">↗ headers</a></li>
</ul>
`,
  en: `<p><a href="https://developer.mozilla.org/docs/Web/HTTP/CSP">Content Security Policy (CSP)</a> is important to guard your Next.js application against various security threats such as cross-site scripting (XSS), clickjacking, and other code injection attacks.</p>
<p>By using CSP, developers can specify which origins are permissible for content sources, scripts, stylesheets, images, fonts, objects, media (audio, video), iframes, and more.</p>
<p><strong>Examples</strong></p>
<ul>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/with-strict-csp">Strict CSP</a></li>
</ul>
<h2 id="nonces">Nonces</h2>
<p>A <a href="https://developer.mozilla.org/docs/Web/HTML/Global_attributes/nonce">nonce</a> is a unique, random string of characters created for a one-time use. It is used in conjunction with CSP to selectively allow certain inline scripts or styles to execute, bypassing strict CSP directives.</p>
<h3 id="why-use-a-nonce">Why use a nonce?</h3>
<p>CSP can block both inline and external scripts to prevent attacks. A nonce lets you safely allow specific scripts to run—only if they include the matching nonce value.</p>
<p>If an attacker wanted to load a script into your page, they'd need to guess the nonce value. That's why the nonce must be unpredictable and unique for every request.</p>
<h3 id="adding-a-nonce-with-proxy">Adding a nonce with Proxy</h3>
<p><a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a> enables you to add headers and generate nonces before the page renders.</p>
<p>Every time a page is viewed, a fresh nonce should be generated. This means that you <strong>must use <a href="#/docs/app/glossary#dynamic-rendering">dynamic rendering</a> to add nonces</strong>.</p>
<p>For example:</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>In development, <code>'unsafe-eval'</code> is required because React uses <code>eval</code> to provide enhanced debugging information, such as reconstructing server-side error stacks in the browser. <code>unsafe-eval</code> is not required for production. Neither React nor Next.js use <code>eval</code> in production by default.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextRequest, NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64')
  const isDev = process.env.NODE_ENV === 'development'
  const cspHeader = \`
    default-src 'self';
    script-src 'self' 'nonce-\${nonce}' 'strict-dynamic'\${isDev ? " 'unsafe-eval'" : ''};
    style-src 'self' 'nonce-\${nonce}';
    img-src 'self' blob: data:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
\`
  // Replace newline characters and spaces
  const contentSecurityPolicyHeaderValue = cspHeader
    .replace(/\\s{2,}/g, ' ')
    .trim()

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-nonce', nonce)

  requestHeaders.set(
    'Content-Security-Policy',
    contentSecurityPolicyHeaderValue
  )

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
  response.headers.set(
    'Content-Security-Policy',
    contentSecurityPolicyHeaderValue
  )

  return response
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

export function proxy(request) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64')
  const isDev = process.env.NODE_ENV === 'development'
  const cspHeader = \`
    default-src 'self';
    script-src 'self' 'nonce-\${nonce}' 'strict-dynamic'\${isDev ? " 'unsafe-eval'" : ''};
    style-src 'self' 'nonce-\${nonce}';
    img-src 'self' blob: data:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
\`
  // Replace newline characters and spaces
  const contentSecurityPolicyHeaderValue = cspHeader
    .replace(/\\s{2,}/g, ' ')
    .trim()

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-nonce', nonce)
  requestHeaders.set(
    'Content-Security-Policy',
    contentSecurityPolicyHeaderValue
  )

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
  response.headers.set(
    'Content-Security-Policy',
    contentSecurityPolicyHeaderValue
  )

  return response
}</code></pre>
<p>By default, Proxy runs on all requests. You can filter Proxy to run on specific paths using a <a href="#/docs/app/api-reference/file-conventions/proxy#matcher"><code>matcher</code></a>.</p>
<p>We recommend ignoring matching prefetches (from <code>next/link</code>) and static assets that don't need the CSP header.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    {
      source: '/((?!api|_next/static|_next/image|favicon.ico).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    {
      source: '/((?!api|_next/static|_next/image|favicon.ico).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
}</code></pre>
<h3 id="how-nonces-work-in-nextjs">How nonces work in Next.js</h3>
<p>To use a nonce, your page must be <strong>dynamically rendered</strong>. This is because Next.js applies nonces during <strong>server-side rendering</strong>, based on the CSP header present in the request. Static pages are generated at build time, when no request or response headers exist—so no nonce can be injected.</p>
<p>Here’s how nonce support works in a dynamically rendered page:</p>
<ol>
<li><strong>Proxy generates a nonce</strong>: Your proxy creates a unique nonce for the request, adds it to your <code>Content-Security-Policy</code> header, and also sets it in a custom <code>x-nonce</code> header.</li>
<li><strong>Next.js extracts the nonce</strong>: During rendering, Next.js parses the <code>Content-Security-Policy</code> header and extracts the nonce using the <code>'nonce-{value}'</code> pattern.</li>
<li><strong>Nonce is applied automatically</strong>: Next.js attaches the nonce to:<ul>
<li>Framework scripts (React, Next.js runtime)</li>
<li>Page-specific JavaScript bundles</li>
<li>Inline styles and scripts generated by Next.js</li>
<li>Any <code>&lt;Script&gt;</code> components using the <code>nonce</code> prop</li>
</ul>
</li>
</ol>
<p>Because of this automatic behavior, you don’t need to manually add a nonce to each tag.</p>
<h3 id="forcing-dynamic-rendering">Forcing dynamic rendering</h3>
<p>If you're using nonces, you may need to explicitly opt pages into dynamic rendering:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { connection } from 'next/server'

export default async function Page() {
  // wait for an incoming request to render this page
  await connection()
  // Your page content
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.jsx"'><code>import { connection } from 'next/server'

export default async function Page() {
  // wait for an incoming request to render this page
  await connection()
  // Your page content
}</code></pre>
<h3 id="reading-the-nonce">Reading the nonce</h3>
<p>You can read the nonce from a <a href="#/docs/app/getting-started/server-and-client-components">Server Component</a> using <a href="#/docs/app/api-reference/functions/headers"><code>headers</code></a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { headers } from 'next/headers'
import Script from 'next/script'

export default async function Page() {
  const nonce = (await headers()).get('x-nonce')

  return (
    &lt;Script
      src="https://www.googletagmanager.com/gtag/js"
      strategy="afterInteractive"
      nonce={nonce}
    /&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.jsx"'><code>import { headers } from 'next/headers'
import Script from 'next/script'

export default async function Page() {
  const nonce = (await headers()).get('x-nonce')

  return (
    &lt;Script
      src="https://www.googletagmanager.com/gtag/js"
      strategy="afterInteractive"
      nonce={nonce}
    /&gt;
  )
}</code></pre>
<h2 id="static-vs-dynamic-rendering-with-csp">Static vs Dynamic Rendering with CSP</h2>
<p>Using nonces has important implications for how your Next.js application renders:</p>
<h3 id="dynamic-rendering-requirement">Dynamic Rendering Requirement</h3>
<p>When you use nonces in your CSP, <strong>all pages must be dynamically rendered</strong>. This means:</p>
<ul>
<li>Pages will build successfully but may encounter runtime errors if not properly configured for dynamic rendering</li>
<li>Each request generates a fresh page with a new nonce</li>
<li>Static optimization and Incremental Static Regeneration (ISR) are disabled</li>
<li>Pages cannot be cached by CDNs without additional configuration</li>
<li><strong>Partial Prerendering (PPR) is incompatible</strong> with nonce-based CSP since static shell scripts won't have access to the nonce</li>
</ul>
<h3 id="performance-implications">Performance Implications</h3>
<p>The shift from static to dynamic rendering affects performance:</p>
<ul>
<li><strong>Slower initial page loads</strong>: Pages must be generated on each request</li>
<li><strong>Increased server load</strong>: Every request requires server-side rendering</li>
<li><strong>No CDN caching</strong>: Dynamic pages cannot be cached at the edge by default</li>
<li><strong>Higher hosting costs</strong>: More server resources needed for dynamic rendering</li>
</ul>
<h3 id="when-to-use-nonces">When to use nonces</h3>
<p>Consider nonces when:</p>
<ul>
<li>You have strict security requirements that prohibit <code>'unsafe-inline'</code></li>
<li>Your application handles sensitive data</li>
<li>You need to allow specific inline scripts while blocking others</li>
<li>Compliance requirements mandate strict CSP</li>
</ul>
<h2 id="without-nonces">Without Nonces</h2>
<p>For applications that do not require nonces, you can set the CSP header directly in your <a href="#/docs/app/api-reference/config/next-config-js"><code>next.config.js</code></a> file:</p>
<pre data-lang='js title="next.config.js"'><code>const isDev = process.env.NODE_ENV === 'development'

const cspHeader = \`
    default-src 'self';
    script-src 'self' 'unsafe-inline'\${isDev ? " 'unsafe-eval'" : ''};
    style-src 'self' 'unsafe-inline';
    img-src 'self' blob: data:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
\`

module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader.replace(/\\n/g, ''),
          },
        ],
      },
    ]
  },
}</code></pre>
<h2 id="subresource-integrity-experimental">Subresource Integrity (Experimental)</h2>
<p>As an alternative to nonces, Next.js offers experimental support for hash-based CSP using Subresource Integrity (SRI). This approach allows you to maintain static generation while still having a strict CSP.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This feature is experimental and available in App Router applications.</p>
</blockquote>
<h3 id="how-sri-works">How SRI works</h3>
<p>Instead of using nonces, SRI generates cryptographic hashes of your JavaScript files at build time. These hashes are added as <code>integrity</code> attributes to script tags, allowing browsers to verify that files haven't been modified during transit.</p>
<h3 id="enabling-sri">Enabling SRI</h3>
<p>Add the experimental SRI configuration to your <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    sri: {
      algorithm: 'sha256', // or 'sha384' or 'sha512'
    },
  },
}

module.exports = nextConfig</code></pre>
<h3 id="csp-configuration-with-sri">CSP configuration with SRI</h3>
<p>When SRI is enabled, you can continue using your existing CSP policies. SRI works independently by adding <code>integrity</code> attributes to your assets:</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>For dynamic rendering scenarios, you can still generate nonces with proxy if needed, combining both SRI integrity attributes and nonce-based CSP approaches.</p>
</blockquote>
<pre data-lang='js title="next.config.js"'><code>const isDev = process.env.NODE_ENV === 'development'

const cspHeader = \`
    default-src 'self';
    script-src 'self'\${isDev ? " 'unsafe-eval'" : ''};
    style-src 'self';
    img-src 'self' blob: data:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
\`

module.exports = {
  experimental: {
    sri: {
      algorithm: 'sha256',
    },
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader.replace(/\\n/g, ''),
          },
        ],
      },
    ]
  },
}</code></pre>
<h3 id="benefits-of-sri-over-nonces">Benefits of SRI over nonces</h3>
<ul>
<li><strong>Static generation</strong>: Pages can be statically generated and cached</li>
<li><strong>CDN compatibility</strong>: Static pages work with CDN caching</li>
<li><strong>Better performance</strong>: No server-side rendering required for each request</li>
<li><strong>Build-time security</strong>: Hashes are generated at build time, ensuring integrity</li>
</ul>
<h3 id="limitations-of-sri">Limitations of SRI</h3>
<ul>
<li><strong>Experimental</strong>: Feature may change or be removed</li>
<li><strong>App Router only</strong>: Not supported in Pages Router</li>
<li><strong>Build-time only</strong>: Cannot handle dynamically generated scripts</li>
</ul>
<h2 id="development-vs-production-considerations">Development vs Production Considerations</h2>
<p>CSP implementation differs between development and production environments:</p>
<h3 id="development-environment">Development Environment</h3>
<p>In development, you will need to enable <code>'unsafe-eval'</code> because React uses <code>eval</code> to provide enhanced debugging information, such as reconstructing server-side error stacks in the browser to show you where errors originated on the server:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64')
  const isDev = process.env.NODE_ENV === 'development'

  const cspHeader = \`
    default-src 'self';
    script-src 'self' 'nonce-\${nonce}' 'strict-dynamic' \${isDev ? "'unsafe-eval'" : ''};
    style-src 'self' \${isDev ? "'unsafe-inline'" : \`'nonce-\${nonce}'\`};
    img-src 'self' blob: data:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
\`

  // Rest of proxy implementation
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>export function proxy(request) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64')
  const isDev = process.env.NODE_ENV === 'development'

  const cspHeader = \`
    default-src 'self';
    script-src 'self' 'nonce-\${nonce}' 'strict-dynamic' \${isDev ? "'unsafe-eval'" : ''};
    style-src 'self' \${isDev ? "'unsafe-inline'" : \`'nonce-\${nonce}'\`};
    img-src 'self' blob: data:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
\`

  // Rest of proxy implementation
}</code></pre>
<h3 id="production-deployment">Production Deployment</h3>
<p>Common issues in production:</p>
<ul>
<li><strong>Nonce not applied</strong>: Ensure your proxy runs on all necessary routes</li>
<li><strong>Static assets blocked</strong>: Verify your CSP allows Next.js static assets</li>
<li><strong>Third-party scripts</strong>: Add necessary domains to your CSP policy</li>
</ul>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="third-party-scripts">Third-party Scripts</h3>
<p>When using third-party scripts with CSP:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { GoogleTagManager } from '@next/third-parties/google'
import { headers } from 'next/headers'

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const nonce = (await headers()).get('x-nonce')

  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        {children}
        &lt;GoogleTagManager gtmId="GTM-XYZ" nonce={nonce} /&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.jsx"'><code>import { GoogleTagManager } from '@next/third-parties/google'
import { headers } from 'next/headers'

export default async function RootLayout({ children }) {
  const nonce = (await headers()).get('x-nonce')

  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        {children}
        &lt;GoogleTagManager gtmId="GTM-XYZ" nonce={nonce} /&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>Update your CSP to allow third-party domains:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>const cspHeader = \`
  default-src 'self';
  script-src 'self' 'nonce-\${nonce}' 'strict-dynamic' https://www.googletagmanager.com;
  connect-src 'self' https://www.google-analytics.com;
  img-src 'self' data: https://www.google-analytics.com;
\`</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>const cspHeader = \`
  default-src 'self';
  script-src 'self' 'nonce-\${nonce}' 'strict-dynamic' https://www.googletagmanager.com;
  connect-src 'self' https://www.google-analytics.com;
  img-src 'self' data: https://www.google-analytics.com;
\`</code></pre>
<h3 id="common-csp-violations">Common CSP Violations</h3>
<ol>
<li><strong>Inline styles</strong>: Use CSS-in-JS libraries that support nonces or move styles to external files</li>
<li><strong>Dynamic imports</strong>: Ensure dynamic imports are allowed in your script-src policy</li>
<li><strong>WebAssembly</strong>: Add <code>'wasm-unsafe-eval'</code> if using WebAssembly</li>
<li><strong>Service workers</strong>: Add appropriate policies for service worker scripts</li>
</ol>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.2.0</code></td>
<td>Experimental SRI support added for Turbopack</td>
</tr>
<tr>
<td><code>v14.0.0</code></td>
<td>Experimental SRI support added for hash-based CSP</td>
</tr>
<tr>
<td><code>v13.4.20</code></td>
<td>Recommended for proper nonce handling and CSP header parsing.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/proxy">proxy.js</a>: API reference for the proxy.js file.</li>
<li><a href="#/docs/app/api-reference/functions/headers">headers</a>: API reference for the headers function.</li>
</ul>
`
})
