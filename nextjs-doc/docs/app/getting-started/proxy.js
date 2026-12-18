registerDocument("/docs/app/getting-started/proxy", {
  ko: `<h2 id="proxy">프록시</h2>
<blockquote>
<p>알아 두기</p>
<p>Next.js 16부터 Middleware는 이제 프록시라고 불리며 그 목적을 더 잘 반영합니다. 이 기능은 동일하게 유지됩니다.</p>
</blockquote>
<p>프록시는 요청이 완료되기 전에 코드를 실행할 수 있습니다. 그런 다음 수신 요청을 기반으로 요청을 기반으로 요청 또는 응답 헤더를 수정하거나 수정하거나 수정하여 응답을 수정할 수 있습니다.</p>
<h3 id="use-cases">사용 사례</h3>
<p>프록시가 유효하다는 일반적인 시나리오는 다음과 같습니다.</p>
<ul>
<li>모든 페이지 또는 페이지의 하위 세트에 대한 헤더를 수정</li>
<li>A/B 테스트 또는 실험을 기반으로 한 다른 페이지로 리베이트</li>
<li>Programmatic redirects based on 수신 요청 속성</li>
</ul>
<p><a href="#/docs/app/api-reference/config/next-config-js/redirects">redirects</a>을 사용하기 위해서는 <code>next.config.ts</code>의 <code>redirects</code> 구성을 먼저 사용해야 합니다. 프록시는 데이터 또는 더 복잡한 논리를 요청할 때 사용되어야 합니다.</p>
<h3 id="limitations">제한</h3>
<p>프록시는 느린 데이터 fetching을 위해 의도하지 않습니다. 프록시는 권한 기반 리디렉션과 같은 낙관적 검사에 도움이 될 수 있지만 전체 세션 관리 또는 권한화 솔루션으로 사용되지 않아야 합니다. <a href="#/docs/app/guides/authentication#optimistic-checks-with-proxy-optional">↗ optimistic checks</a></p>
<p><a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 및 <a href="#/docs/app/api-reference/directives/use-server">use server</a>와 같은 지침은 프록시에 영향을 미치지 않기 때문에 프록시에 영향을 미치지 않습니다. <a href="#/docs/app/api-reference/directives">↗ directive transforms</a></p>
<p><code>cache</code>, <code>next.revalidate</code>, <code>next.tags</code>과 같은 <code>fetch</code> 옵션은 <code>cache</code> 응답이 아닙니다. 프록시에서 데이터를 재사용하려면 외부 <code>cache</code> 또는 데이터 저장소를 사용하십시오. 또는 Server Component 또는 Route Handler와 같은 지원되는 컨텍스트로 작업을 이동하십시오. <a href="#/docs/app/guides/redirecting#managing-redirects-at-scale-advanced">↗ external cache or data store</a></p>
<h3 id="convention">협약</h3>
<p>프로젝트 루트의 <code>proxy.ts</code> (또는 <code>.js</code>) 파일을 만들거나, 해당되는 경우 <code>src</code> 내부에 <code>src</code>를 작성하므로 페이지 또는 앱과 같은 수준에 위치합니다.</p>
<blockquote>
<p><strong>Note:</strong></p>
<p>프로젝트 당 하나의 <code>proxy.ts</code> 파일만 지원되는 반면, proxy logic을 모듈로 구성할 수 있습니다. 별도 <code>.ts</code> 또는 <code>.js</code> 파일로 프록시 기능을 끊고 <code>proxy.ts</code> 파일로 가져 오기. 이 는 중앙 제어를 위해 <code>proxy.ts</code>에 통합된 경로 별 프록시의 클리너 관리를 허용합니다. 단일 프록시 파일을 관리함으로써 구성을 단순화하고 잠재적 충돌을 방지하고 여러 프록시 레이어를 피함으로써 성능을 최적화합니다.</p>
</blockquote>
<h3 id="example">예제</h3>
<p>프록시 기능을 기본 내보내기 또는 <code>proxy</code> 내보내기으로 내보내는 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked \`async\` if using \`await\` inside
export function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL('/home', request.url))
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: '/about/:path*',
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

// This function can be marked \`async\` if using \`await\` inside
export function proxy(request) {
  return NextResponse.redirect(new URL('/home', request.url))
}

// Alternatively, you can use a default export:
// export default function proxy(request) { ... }

export const config = {
  matcher: '/about/:path*',
}</code></pre>
<p><code>matcher</code> config는 특정 경로에 실행할 프록시를 필터링할 수 있습니다. 경로 일치에 대한 더 자세한 내용은 일치 문서를 참조하세요. <a href="#/docs/app/api-reference/file-conventions/proxy#matcher">↗ Matcher</a></p>
<p><code>proxy</code>을 사용하거나 <code>proxy</code> <a href="#/docs/app/api-reference/file-conventions/proxy">API 참조</a>를 참조하는 것에 대해 더 읽어보십시오. <a href="#/docs/app/guides/backend-for-frontend#proxy">↗ using proxy</a></p>
<h2 id="api-reference">API 레퍼런스</h2>
<p>Proxy에 대해 자세히 알아보기</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/proxy">proxy.js</a>: proxy.js 파일에 대한 API 참조.</li>
<li>Frontend에 대한 백업 : Backend Framework로 Next.js를 사용하는 방법을 알아보세요. <a href="#/docs/app/guides/backend-for-frontend">↗ Backend for Frontend</a></li>
</ul>
`,
  en: `<h2 id="proxy">Proxy</h2>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Starting with Next.js 16, Middleware is now called Proxy to better reflect its purpose. The functionality remains the same.</p>
</blockquote>
<p>Proxy allows you to run code before a request is completed. Then, based on the incoming request, you can modify the response by rewriting, redirecting, modifying the request or response headers, or responding directly.</p>
<h3 id="use-cases">Use cases</h3>
<p>Some common scenarios where Proxy is effective include:</p>
<ul>
<li>Modifying headers for all pages or a subset of pages</li>
<li>Rewriting to different pages based on A/B tests or experiments</li>
<li>Programmatic redirects based on incoming request properties</li>
</ul>
<p>For simple redirects, consider using the <a href="#/docs/app/api-reference/config/next-config-js/redirects"><code>redirects</code></a> configuration in <code>next.config.ts</code> first. Proxy should be used when you need access to request data or more complex logic.</p>
<h3 id="limitations">Limitations</h3>
<p>Proxy is <em>not</em> intended for slow data fetching. While Proxy can be helpful for <a href="#/docs/app/guides/authentication#optimistic-checks-with-proxy-optional">optimistic checks</a> such as permission-based redirects, it should not be used as a full session management or authorization solution.</p>
<p>Directives such as <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> and <a href="#/docs/app/api-reference/directives/use-server"><code>use server</code></a> have no effect in Proxy, because Proxy does not apply <a href="#/docs/app/api-reference/directives">directive transforms</a>.</p>
<p><code>fetch</code> options such as <code>cache</code>, <code>next.revalidate</code>, and <code>next.tags</code> also do not cache responses. To reuse cached data in Proxy, use an <a href="#/docs/app/guides/redirecting#managing-redirects-at-scale-advanced">external cache or data store</a>. Alternatively, move the work to a supported context, such as a Server Component or Route Handler.</p>
<h3 id="convention">Convention</h3>
<p>Create a <code>proxy.ts</code> (or <code>.js</code>) file in the project root, or inside <code>src</code> if applicable, so that it is located at the same level as <code>pages</code> or <code>app</code>.</p>
<blockquote>
<p><strong>Note:</strong></p>
<p>While only one <code>proxy.ts</code> file is supported per project, you can still organize your proxy logic into modules. Break out proxy functionalities into separate <code>.ts</code> or <code>.js</code> files and import them into your main <code>proxy.ts</code> file. This allows for cleaner management of route-specific proxy, aggregated in the <code>proxy.ts</code> for centralized control. By enforcing a single proxy file, it simplifies configuration, prevents potential conflicts, and optimizes performance by avoiding multiple proxy layers.</p>
</blockquote>
<h3 id="example">Example</h3>
<p>You can export your proxy function as either a default export or a named <code>proxy</code> export:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked \`async\` if using \`await\` inside
export function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL('/home', request.url))
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: '/about/:path*',
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'

// This function can be marked \`async\` if using \`await\` inside
export function proxy(request) {
  return NextResponse.redirect(new URL('/home', request.url))
}

// Alternatively, you can use a default export:
// export default function proxy(request) { ... }

export const config = {
  matcher: '/about/:path*',
}</code></pre>
<p>The <code>matcher</code> config allows you to filter Proxy to run on specific paths. See the <a href="#/docs/app/api-reference/file-conventions/proxy#matcher">Matcher</a> documentation for more details on path matching.</p>
<p>Read more about <a href="#/docs/app/guides/backend-for-frontend#proxy">using <code>proxy</code></a>, or refer to the <code>proxy</code> <a href="#/docs/app/api-reference/file-conventions/proxy">API reference</a>.</p>
<h2 id="api-reference">API Reference</h2>
<p>Learn more about Proxy</p>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/proxy">proxy.js</a>: API reference for the proxy.js file.</li>
<li><a href="#/docs/app/guides/backend-for-frontend">Backend for Frontend</a>: Learn how to use Next.js as a backend framework</li>
</ul>
`
})
