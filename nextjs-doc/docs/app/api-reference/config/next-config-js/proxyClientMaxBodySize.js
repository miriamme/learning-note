registerDocument("/docs/app/api-reference/config/next-config-js/proxyClientMaxBodySize", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p>프록시가 사용되면 Next.js는 요청체를 자동으로 복제하고 여러 번의 읽기를 가능하게하기 위해 메모리에 버퍼합니다. 프록시 및 언더 라이닝 경로 핸들러 모두. 과도한 기억 사용법을 방지하기 위하여, 이 윤곽 선택권은 완충기 몸에 크기 한계를 놓습니다.</p>
<p>기본적으로 최대 신체 크기는 10MB입니다. 요청 시 신체가 이 한계를 초과하면 신체는 한계에 버퍼링되며 경고는 제한을 초과하는 경로가 나타내는 것을 기록합니다.</p>
<h2 id="options">옵션</h2>
<h3 id="string-format-recommended">String 형식 (추천)</h3>
<p>인간의 읽기 쉬운 문자열 형식을 사용하여 크기를 지정:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    proxyClientMaxBodySize: '1mb',
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    proxyClientMaxBodySize: '1mb',
  },
}

module.exports = nextConfig</code></pre>
<p>지원되는 단위: <code>b</code>, <code>kb</code>, <code>mb</code>, <code>gb</code></p>
<h3 id="number-format">번호 형식</h3>
<p>또는, 바이트의 크기를 숫자로 지정하십시오:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    proxyClientMaxBodySize: 1048576, // 1MB in bytes
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    proxyClientMaxBodySize: 1048576, // 1MB in bytes
  },
}

module.exports = nextConfig</code></pre>
<h2 id="behavior">동작 방식</h2>
<p>요청 시 신체가 구성한 한계를 초과합니다.</p>
<ol>
<li>Next.js는 첫 번째 N 바이트만 버퍼합니다 (한도까지)</li>
<li>경고는 제한을 초과하는 경로를 나타내는 콘솔에 기록됩니다.</li>
<li>요청은 일반적으로 처리 계속되지만 부분 몸만 사용할 수 있습니다.</li>
<li>요청은 실패하거나 클라이언트에 오류를 반환하지 않습니다.</li>
</ol>
<p>애플리케이션이 전체 요청 몸을 처리 할 필요가 있다면, 당신은 중 하나야한다 :</p>
<ul>
<li><code>proxyClientMaxBodySize</code> 제한을 증가</li>
<li>당신의 신청 논리에서 은밀한 부분 몸을 취급하십시오</li>
</ul>
<h2 id="example">예제</h2>
<pre data-lang='ts title="proxy.ts"'><code>import { NextRequest, NextResponse } from 'next/server'

export async function proxy(request: NextRequest) {
  // Next.js automatically buffers the body with the configured size limit
  // You can read the body in proxy...
  const body = await request.text()

  // If the body exceeded the limit, only partial data will be available
  console.log('Body size:', body.length)

  return NextResponse.next()
}</code></pre>
<pre data-lang='ts title="app/api/upload/route.ts"'><code>import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  // ...and the body is still available in your route handler
  const body = await request.text()

  console.log('Body in route handler:', body.length)

  return NextResponse.json({ received: body.length })
}</code></pre>
<h2 id="good-to-know">좋은 알고</h2>
<ul>
<li>이 설정은 프록시가 애플리케이션에 사용될 때만 적용됩니다.</li>
<li>10MB의 기본 제한은 메모리 사용 및 일반적인 사용 사례를 균형화하도록 설계되었습니다.</li>
<li>제한은 모든 동시 요청을 통해 전 세계적으로 적용되지 않습니다.</li>
<li>대용량 파일 업로드를 처리하는 경우, 따라 제한을 늘리기</li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>When proxy is used, Next.js automatically clones the request body and buffers it in memory to enable multiple reads - both in proxy and the underlying route handler. To prevent excessive memory usage, this configuration option sets a size limit on the buffered body.</p>
<p>By default, the maximum body size is <strong>10MB</strong>. If a request body exceeds this limit, the body will only be buffered up to the limit, and a warning will be logged indicating which route exceeded the limit.</p>
<h2 id="options">Options</h2>
<h3 id="string-format-recommended">String format (recommended)</h3>
<p>Specify the size using a human-readable string format:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    proxyClientMaxBodySize: '1mb',
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    proxyClientMaxBodySize: '1mb',
  },
}

module.exports = nextConfig</code></pre>
<p>Supported units: <code>b</code>, <code>kb</code>, <code>mb</code>, <code>gb</code></p>
<h3 id="number-format">Number format</h3>
<p>Alternatively, specify the size in bytes as a number:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    proxyClientMaxBodySize: 1048576, // 1MB in bytes
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    proxyClientMaxBodySize: 1048576, // 1MB in bytes
  },
}

module.exports = nextConfig</code></pre>
<h2 id="behavior">Behavior</h2>
<p>When a request body exceeds the configured limit:</p>
<ol>
<li>Next.js will buffer only the first N bytes (up to the limit)</li>
<li>A warning will be logged to the console indicating the route that exceeded the limit</li>
<li>The request will continue processing normally, but only the partial body will be available</li>
<li>The request will <strong>not</strong> fail or return an error to the client</li>
</ol>
<p>If your application needs to process the full request body, you should either:</p>
<ul>
<li>Increase the <code>proxyClientMaxBodySize</code> limit</li>
<li>Handle the partial body gracefully in your application logic</li>
</ul>
<h2 id="example">Example</h2>
<pre data-lang='ts title="proxy.ts"'><code>import { NextRequest, NextResponse } from 'next/server'

export async function proxy(request: NextRequest) {
  // Next.js automatically buffers the body with the configured size limit
  // You can read the body in proxy...
  const body = await request.text()

  // If the body exceeded the limit, only partial data will be available
  console.log('Body size:', body.length)

  return NextResponse.next()
}</code></pre>
<pre data-lang='ts title="app/api/upload/route.ts"'><code>import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  // ...and the body is still available in your route handler
  const body = await request.text()

  console.log('Body in route handler:', body.length)

  return NextResponse.json({ received: body.length })
}</code></pre>
<h2 id="good-to-know">Good to know</h2>
<ul>
<li>This setting only applies when proxy is used in your application</li>
<li>The default limit of 10MB is designed to balance memory usage and typical use cases</li>
<li>The limit applies per-request, not globally across all concurrent requests</li>
<li>For applications handling large file uploads, consider increasing the limit accordingly</li>
</ul>
`
})
