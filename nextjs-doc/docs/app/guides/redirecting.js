registerDocument("/docs/app/guides/redirecting", {
  ko: `<p>Next.js에서 리디렉션을 처리 할 수 있는 몇 가지 방법이 있습니다. 이 페이지는 각 사용 가능한 옵션, 사용 사례를 통해 이동하고 리디렉션의 큰 숫자를 관리하는 방법.</p>
<table>
<thead>
<tr>
<th>API</th>
<th>목적</th>
<th>어디</th>
<th>Status Code</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/guides/redirecting#redirect-function"><code>redirect</code></a></td>
<td>뮤테이션 또는 이벤트 후의 사용자를 다시</td>
<td>서버 컴포넌트, 서버 기능, 루트 핸들러</td>
<td>307 (보통) 또는 303 (서버 작업)</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/redirecting#permanentredirect-function"><code>permanentRedirect</code></a></td>
<td>뮤테이션 또는 이벤트 후의 사용자를 다시</td>
<td>서버 컴포넌트, 서버 기능, 루트 핸들러</td>
<td>308 (Permanent)</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/redirecting#userouter-hook"><code>useRouter</code></a></td>
<td>고객 편의성</td>
<td>Client Components의 Event Handlers</td>
<td>N/A</td>
</tr>
<tr>
<td><code>redirects</code> 에서 <code>next.config.js</code> <a href="#/docs/app/guides/redirecting#redirects-in-nextconfigjs">↗ next.config.js에서 리디렉션</a></td>
<td>길을 따라 들어오는 요청을 다시</td>
<td><code>next.config.js</code> 파일</td>
<td>307 (보통) 또는 308 (Permanent)</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/redirecting#nextresponseredirect-in-proxy"><code>NextResponse.redirect</code></a></td>
<td>상태에 따라 들어오는 요청을 다시</td>
<td>프록시</td>
<td>모든 것</td>
</tr>
</tbody></table>
<h2 id="redirect-function"><code>redirect</code> 기능</h2>
<p><code>redirect</code> 함수는 <code>redirect</code>을 다른 URL로 설정할 수 있습니다. <a href="#/docs/app/getting-started/server-and-client-components">서버 컴포넌트</a>, Route 핸들러 및 <a href="#/docs/app/getting-started/mutating-data">Server Functions</a>에서 <code>redirect</code>을 호출할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/route">↗ 라우트 핸들러</a></p>
<p><code>redirect</code>은 종종 뮤테이션 또는 이벤트 후 사용됩니다. 예를 들어, 게시물을 작성 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function createPost(id: string) {
  try {
    // Call database
  } catch (error) {
    // Handle errors
  }

  revalidatePath('/posts') // Update cached posts
  redirect(\`/post/\${id}\`) // Navigate to the new post page
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function createPost(id) {
  try {
    // Call database
  } catch (error) {
    // Handle errors
  }

  revalidatePath('/posts') // Update cached posts
  redirect(\`/post/\${id}\`) // Navigate to the new post page
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>서버 동작에서 <code>redirect</code>은 JavaScript가 사용할 때 클라이언트 측 내비게이션을 수행합니다. JavaScript 없이, 양식 제출은 303 (See Other)을 사용합니다. 다른 컨텍스트에서 <code>redirect</code>는 307 (Temporary Redirect)를 사용합니다.</li>
<li><code>redirect</code>은 오류를 발생하므로 <code>try/catch</code> 문헌을 사용할 때 <code>try</code> 블록 밖에 호출해야 합니다.</li>
<li><code>redirect</code>은 렌더링 과정에서 클라이언트 컴포넌트에 호출 할 수 있지만 이벤트 핸들러에 없습니다. 대신 <code>useRouter</code> 후크를 사용할 수 있습니다. <a href="#/docs/app/guides/redirecting#userouter-hook">↗ useRouter hook</a></li>
<li><code>redirect</code>은 절대 URL을 허용하고 <code>redirect</code>에 외부 링크에 사용할 수 있습니다.</li>
<li>렌더링 프로세스 전에 리디렉션하고 싶다면 <a href="#/docs/app/guides/redirecting#redirects-in-nextconfigjs">next.config.js</a> 또는 <a href="#/docs/app/guides/redirecting#nextresponseredirect-in-proxy">프록시</a>를 사용하십시오.</li>
</ul>
</blockquote>
<p>자세한 내용은 <code>redirect</code> API 참조를 참조하십시오. <a href="#/docs/app/api-reference/functions/redirect">↗ redirect API reference</a></p>
<h2 id="permanentredirect-function"><code>permanentRedirect</code> 기능</h2>
<p><code>permanentRedirect</code> 함수는 사용자가 다른 URL로 영구적으로 리디렉션할 수 있습니다. <a href="#/docs/app/getting-started/server-and-client-components">서버 컴포넌트</a>, Route 핸들러 및 <a href="#/docs/app/getting-started/mutating-data">Server Functions</a>에서 <code>permanentRedirect</code>을 호출할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/route">↗ 라우트 핸들러</a></p>
<p><code>permanentRedirect</code>은 종종 사용자가 사용자의 프로필 URL을 변경한 후, 엔티티티의 대문 URL을 변경하는 mutation 또는 event 후에 사용됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { permanentRedirect } from 'next/navigation'
import { revalidateTag } from 'next/cache'

export async function updateUsername(username: string, formData: FormData) {
  try {
    // Call database
  } catch (error) {
    // Handle errors
  }

  revalidateTag('username', 'max') // Update all references to the username
  permanentRedirect(\`/profile/\${username}\`) // Navigate to the new user profile
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { permanentRedirect } from 'next/navigation'
import { revalidateTag } from 'next/cache'

export async function updateUsername(username, formData) {
  try {
    // Call database
  } catch (error) {
    // Handle errors
  }

  revalidateTag('username', 'max') // Update all references to the username
  permanentRedirect(\`/profile/\${username}\`) // Navigate to the new user profile
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>서버 동작에서 <code>permanentRedirect</code>은 JavaScript가 사용할 때 클라이언트 측 내비게이션을 수행합니다. JavaScript 없이, 양식 제출은 303 (참고 기타)를 사용합니다. 다른 컨텍스트에서 <code>permanentRedirect</code>는 308 (Permanent Redirect)을 사용합니다.</li>
<li><code>permanentRedirect</code>은 절대 URL을 허용하고 외부 링크로 리디렉션 할 수 있습니다.</li>
<li>렌더링 프로세스 전에 리디렉션하고 싶다면 <a href="#/docs/app/guides/redirecting#redirects-in-nextconfigjs">next.config.js</a> 또는 <a href="#/docs/app/guides/redirecting#nextresponseredirect-in-proxy">프록시</a>를 사용하십시오.</li>
</ul>
</blockquote>
<p>자세한 내용은 <code>permanentRedirect</code> API 참조를 참조하십시오. <a href="#/docs/app/api-reference/functions/permanentRedirect">↗ permanentRedirect API reference</a></p>
<h2 id="userouter-hook"><code>useRouter()</code> 걸이</h2>
<p>클라이언트 컴포넌트의 이벤트 핸들러 내부에 리디렉션을 해야 하는 경우 <code>push</code> 메서드를 <code>useRouter</code> 후크에서 사용할 수 있습니다. 예를 들어:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.push('/dashboard')}&gt;
      Dashboard
    &lt;/button&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.push('/dashboard')}&gt;
      Dashboard
    &lt;/button&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>프로그래밍이 필요한 경우, <a href="#/docs/app/api-reference/components/link">&lt;Link&gt;</a> 컴포넌트를 사용해야 합니다.</li>
</ul>
</blockquote>
<p>자세한 내용은 <code>useRouter</code> API 참조를 참조하십시오. <a href="#/docs/app/api-reference/functions/use-router">↗ useRouter API reference</a></p>
<h2 id="redirects-in-nextconfigjs"><code>redirects</code> 에서 <code>next.config.js</code></h2>
<p><code>redirects</code> 파일에서 <code>next.config.js</code> 옵션은 들어오는 요청 경로를 다른 목적지 경로로 리디렉션 할 수 있습니다. 이것은 당신이 페이지의 URL 구조를 변경하거나 <code>redirects</code>의 목록이있을 때 유용합니다.</p>
<p><code>redirects</code>은 경로, 헤더, 쿠키, 쿼리 일치를 지원하며 수신 요청을 기반으로 사용자를 리디렉션 할 수 있습니다. <a href="#/docs/app/api-reference/config/next-config-js/redirects#path-matching">↗ path</a> <a href="#/docs/app/api-reference/config/next-config-js/redirects#header-cookie-and-query-matching">↗ header, cookie, and query matching</a></p>
<p><code>redirects</code>을 사용하려면 <code>next.config.js</code> 파일에 옵션을 추가하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Basic redirect
      {
        source: '/about',
        destination: '/',
        permanent: true,
      },
      // Wildcard path matching
      {
        source: '/blog/:slug',
        destination: '/news/:slug',
        permanent: true,
      },
    ]
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  async redirects() {
    return [
      // Basic redirect
      {
        source: '/about',
        destination: '/',
        permanent: true,
      },
      // Wildcard path matching
      {
        source: '/blog/:slug',
        destination: '/news/:slug',
        permanent: true,
      },
    ]
  },
}</code></pre>
<p>자세한 내용은 <code>redirects</code> API 참조를 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/redirects">↗ redirects API reference</a></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>redirects</code>은 <code>permanent</code> 옵션으로 307(Temporary Redirect) 또는 308(Permanent Redirect) 상태 코드를 반환할 수 있습니다.</li>
<li><code>redirects</code>은 플랫폼에 제한이 있을 수 있습니다. 예를 들어, Vercel에는 1,024 <code>redirects</code>의 한계가 있습니다. <code>redirects</code> (1000+)의 큰 수를 관리하려면 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>를 사용하여 사용자 정의 솔루션을 만들기를 고려하십시오. 더 많은 것을 위해 <code>redirects</code>을 관리하십시오. <a href="#/docs/app/guides/redirecting#managing-redirects-at-scale-advanced">↗ managing redirects at scale</a></li>
<li><code>redirects</code>은 프록시 전에 실행됩니다.</li>
</ul>
</blockquote>
<h2 id="nextresponseredirect-in-proxy"><code>NextResponse.redirect</code> 프록시</h2>
<p>Proxy는 요청이 완료되기 전에 코드를 실행할 수 있습니다. 그런 다음 수신 요청을 기반으로 <code>NextResponse.redirect</code>을 사용하여 다른 URL로 리디렉션합니다. 상태에 따라 사용자가 리디렉션하고 싶은 경우 유용합니다. (예: 인증, 세션 관리 등) 또는 리디렉션의 많은 수를 가지고 있습니다. <a href="#/docs/app/guides/redirecting#managing-redirects-at-scale-advanced">↗ a large number of redirects</a></p>
<p>예를 들어, 사용자가 <code>/login</code> 페이지로 리디렉션하는 경우:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse, NextRequest } from 'next/server'
import { authenticate } from 'auth-provider'

export function proxy(request: NextRequest) {
  const isAuthenticated = authenticate(request)

  // If the user is authenticated, continue as normal
  if (isAuthenticated) {
    return NextResponse.next()
  }

  // Redirect to login page if not authenticated
  return NextResponse.redirect(new URL('/login', request.url))
}

export const config = {
  matcher: '/dashboard/:path*',
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'
import { authenticate } from 'auth-provider'

export function proxy(request) {
  const isAuthenticated = authenticate(request)

  // If the user is authenticated, continue as normal
  if (isAuthenticated) {
    return NextResponse.next()
  }

  // Redirect to login page if not authenticated
  return NextResponse.redirect(new URL('/login', request.url))
}

export const config = {
  matcher: '/dashboard/:path*',
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>프록시는 <code>redirects</code> 이후 <code>next.config.js</code> 및 렌더링 전에 실행됩니다.</li>
</ul>
</blockquote>
<p>더 많은 정보를 위한 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a> 문서 보기.</p>
<h2 id="managing-redirects-at-scale-advanced">스케일(advanced)에서 리디렉션 관리</h2>
<p>리다이렉트(1000+)의 큰 수를 관리하려면 프록시를 사용하여 사용자 정의 솔루션을 만들려고 할 수 있습니다. 이 기능을 사용하면 애플리케이션을 재정적으로 처리 할 수 있습니다.</p>
<p>이렇게하려면 다음을 고려해야 할 것입니다.</p>
<ol>
<li>리디렉션 맵을 만들고 저장합니다.</li>
<li>데이터 조회 성능을 최적화합니다.</li>
</ol>
<blockquote>
<p>Next.js 예제: 아래의 권장 사항을 구현하기 위해 Bloom filter 예제를 사용하여 프록시를 참조하세요. <a href="https://redirects-bloom-filter.vercel.app/">↗ Proxy with Bloom filter</a></p>
</blockquote>
<h3 id="1-creating-and-storing-a-redirect-map">1. 리디렉션 맵 생성 및 저장</h3>
<p>리디렉션 맵은 데이터베이스(보통 키가치 저장소) 또는 JSON 파일에 저장할 수 있는 리디렉션 목록입니다.</p>
<p>다음 데이터 구조를 고려하십시오:</p>
<pre data-lang="json"><code>{
  "/old": {
    "destination": "/new",
    "permanent": true
  },
  "/blog/post-old": {
    "destination": "/blog/post-new",
    "permanent": true
  }
}</code></pre>
<p><a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>에서 Vercel의 <a href="https://vercel.com/docs/global-config/get-started">Global Config</a> 또는 <a href="https://vercel.com/docs/redis">Redis</a>와 같은 데이터베이스에서 읽고 수신 요청을 기반으로 사용자를 리디렉션 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse, NextRequest } from 'next/server'
import { get } from '@vercel/global-config'

type RedirectEntry = {
  destination: string
  permanent: boolean
}

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  const redirectData = await get(pathname)

  if (redirectData &amp;&amp; typeof redirectData === 'string') {
    const redirectEntry: RedirectEntry = JSON.parse(redirectData)
    const statusCode = redirectEntry.permanent ? 308 : 307
    return NextResponse.redirect(redirectEntry.destination, statusCode)
  }

  // No redirect found, continue without redirecting
  return NextResponse.next()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'
import { get } from '@vercel/global-config'

export async function proxy(request) {
  const pathname = request.nextUrl.pathname
  const redirectData = await get(pathname)

  if (redirectData &amp;&amp; typeof redirectData === 'string') {
    const redirectEntry = JSON.parse(redirectData)
    const statusCode = redirectEntry.permanent ? 308 : 307
    return NextResponse.redirect(redirectEntry.destination, statusCode)
  }

  // No redirect found, continue without redirecting
  return NextResponse.next()
}</code></pre>
<h3 id="2-optimizing-data-lookup-performance">2. 최적화된 데이터 조회 성능</h3>
<p>모든 수신 요청에 대한 큰 데이터 세트를 읽는 것은 느리고 비쌉니다. 데이터 검색 성능을 최적화 할 수 있는 두 가지 방법이 있습니다.</p>
<ul>
<li>빠른 읽기에 최적화 된 데이터베이스를 사용합니다.</li>
<li>BB 필터와 같은 데이터 검색 전략을 사용하여 더 큰 리디렉션 파일이나 데이터베이스를 읽기 전에 리디렉션이 존재하면 효율적으로 확인 할 수 있습니다. <a href="https://en.wikipedia.org/wiki/Bloom_filter">↗ Bloom filter</a></li>
</ul>
<p>이전 예를 고려하면 생성 된 피클 필터 파일을 프록시로 가져올 수 있으며 수신 요청 경로가 피클 필터에 존재하는지 확인하십시오.</p>
<p>이 경우, 실제 파일을 확인하고 적절한 URL로 사용자를 리디렉션하는 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>에 요청을 전달합니다. 이것은 Proxy로 큰 리디렉션 파일을 가져올 수 있으며, 모든 수신 요청을 느리게 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse, NextRequest } from 'next/server'
import { ScalableBloomFilter } from 'bloom-filters'
import GeneratedBloomFilter from './redirects/bloom-filter.json'

type RedirectEntry = {
  destination: string
  permanent: boolean
}

// Initialize bloom filter from a generated JSON file
const bloomFilter = ScalableBloomFilter.fromJSON(GeneratedBloomFilter as any)

export async function proxy(request: NextRequest) {
  // Get the path for the incoming request
  const pathname = request.nextUrl.pathname

  // Check if the path is in the bloom filter
  if (bloomFilter.has(pathname)) {
    // Forward the pathname to the Route Handler
    const api = new URL(
      \`/api/redirects?pathname=\${encodeURIComponent(request.nextUrl.pathname)}\`,
      request.nextUrl.origin
    )

    try {
      // Fetch redirect data from the Route Handler
      const redirectData = await fetch(api)

      if (redirectData.ok) {
        const redirectEntry: RedirectEntry | undefined =
          await redirectData.json()

        if (redirectEntry) {
          // Determine the status code
          const statusCode = redirectEntry.permanent ? 308 : 307

          // Redirect to the destination
          return NextResponse.redirect(redirectEntry.destination, statusCode)
        }
      }
    } catch (error) {
      console.error(error)
    }
  }

  // No redirect found, continue the request without redirecting
  return NextResponse.next()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'
import { ScalableBloomFilter } from 'bloom-filters'
import GeneratedBloomFilter from './redirects/bloom-filter.json'

// Initialize bloom filter from a generated JSON file
const bloomFilter = ScalableBloomFilter.fromJSON(GeneratedBloomFilter)

export async function proxy(request) {
  // Get the path for the incoming request
  const pathname = request.nextUrl.pathname

  // Check if the path is in the bloom filter
  if (bloomFilter.has(pathname)) {
    // Forward the pathname to the Route Handler
    const api = new URL(
      \`/api/redirects?pathname=\${encodeURIComponent(request.nextUrl.pathname)}\`,
      request.nextUrl.origin
    )

    try {
      // Fetch redirect data from the Route Handler
      const redirectData = await fetch(api)

      if (redirectData.ok) {
        const redirectEntry = await redirectData.json()

        if (redirectEntry) {
          // Determine the status code
          const statusCode = redirectEntry.permanent ? 308 : 307

          // Redirect to the destination
          return NextResponse.redirect(redirectEntry.destination, statusCode)
        }
      }
    } catch (error) {
      console.error(error)
    }
  }

  // No redirect found, continue the request without redirecting
  return NextResponse.next()
}</code></pre>
<p>그 후, 루트 핸들러에서:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/redirects/route.ts"'><code>import { NextRequest, NextResponse } from 'next/server'
import redirects from '@/app/redirects/redirects.json'

type RedirectEntry = {
  destination: string
  permanent: boolean
}

export function GET(request: NextRequest) {
  const pathname = request.nextUrl.searchParams.get('pathname')
  if (!pathname) {
    return new Response('Bad Request', { status: 400 })
  }

  // Get the redirect entry from the redirects.json file
  const redirect = (redirects as Record&lt;string, RedirectEntry&gt;)[pathname]

  // Account for bloom filter false positives
  if (!redirect) {
    return new Response('No redirect', { status: 400 })
  }

  // Return the redirect entry
  return NextResponse.json(redirect)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/redirects/route.js"'><code>import { NextResponse } from 'next/server'
import redirects from '@/app/redirects/redirects.json'

export function GET(request) {
  const pathname = request.nextUrl.searchParams.get('pathname')
  if (!pathname) {
    return new Response('Bad Request', { status: 400 })
  }

  // Get the redirect entry from the redirects.json file
  const redirect = redirects[pathname]

  // Account for bloom filter false positives
  if (!redirect) {
    return new Response('No redirect', { status: 400 })
  }

  // Return the redirect entry
  return NextResponse.json(redirect)
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>피클 필터를 생성하려면 <a href="https://www.npmjs.com/package/bloom-filters">bloom-filters</a>과 같은 라이브러리를 사용할 수 있습니다.</li>
<li>해당 이용 후기에 달린 코멘트가 없습니다.</li>
</ul>
</blockquote>
<ul>
<li>리디렉션: 리디렉션 함수의 API 참조. <a href="#/docs/app/api-reference/functions/redirect">↗ redirect</a></li>
<li><a href="#/docs/app/api-reference/functions/permanentRedirect">permanentRedirect</a>: 영구적인 함수의 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/proxy">proxy.js</a>: proxy.js 파일에 대한 API 참조.</li>
<li>리디렉션: Next.js 앱에 리디렉션을 추가합니다. <a href="#/docs/app/api-reference/config/next-config-js/redirects">↗ redirects</a></li>
</ul>
`,
  en: `<p>There are a few ways you can handle redirects in Next.js. This page will go through each available option, use cases, and how to manage large numbers of redirects.</p>
<table>
<thead>
<tr>
<th>API</th>
<th>Purpose</th>
<th>Where</th>
<th>Status Code</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/guides/redirecting#redirect-function"><code>redirect</code></a></td>
<td>Redirect user after a mutation or event</td>
<td>Server Components, Server Functions, Route Handlers</td>
<td>307 (Temporary) or 303 (Server Action)</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/redirecting#permanentredirect-function"><code>permanentRedirect</code></a></td>
<td>Redirect user after a mutation or event</td>
<td>Server Components, Server Functions, Route Handlers</td>
<td>308 (Permanent)</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/redirecting#userouter-hook"><code>useRouter</code></a></td>
<td>Perform a client-side navigation</td>
<td>Event Handlers in Client Components</td>
<td>N/A</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/redirecting#redirects-in-nextconfigjs"><code>redirects</code> in <code>next.config.js</code></a></td>
<td>Redirect an incoming request based on a path</td>
<td><code>next.config.js</code> file</td>
<td>307 (Temporary) or 308 (Permanent)</td>
</tr>
<tr>
<td><a href="#/docs/app/guides/redirecting#nextresponseredirect-in-proxy"><code>NextResponse.redirect</code></a></td>
<td>Redirect an incoming request based on a condition</td>
<td>Proxy</td>
<td>Any</td>
</tr>
</tbody></table>
<h2 id="redirect-function"><code>redirect</code> function</h2>
<p>The <code>redirect</code> function allows you to redirect the user to another URL. You can call <code>redirect</code> in <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a>, <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>, and <a href="#/docs/app/getting-started/mutating-data">Server Functions</a>.</p>
<p><code>redirect</code> is often used after a mutation or event. For example, creating a post:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function createPost(id: string) {
  try {
    // Call database
  } catch (error) {
    // Handle errors
  }

  revalidatePath('/posts') // Update cached posts
  redirect(\`/post/\${id}\`) // Navigate to the new post page
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function createPost(id) {
  try {
    // Call database
  } catch (error) {
    // Handle errors
  }

  revalidatePath('/posts') // Update cached posts
  redirect(\`/post/\${id}\`) // Navigate to the new post page
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>In a Server Action, <code>redirect</code> performs a client-side navigation when JavaScript is available. Without JavaScript, the form submission uses a 303 (See Other). In other contexts, <code>redirect</code> uses a 307 (Temporary Redirect).</li>
<li><code>redirect</code> throws an error so it should be called <strong>outside</strong> the <code>try</code> block when using <code>try/catch</code> statements.</li>
<li><code>redirect</code> can be called in Client Components during the rendering process but not in event handlers. You can use the <a href="#/docs/app/guides/redirecting#userouter-hook"><code>useRouter</code> hook</a> instead.</li>
<li><code>redirect</code> also accepts absolute URLs and can be used to redirect to external links.</li>
<li>If you'd like to redirect before the render process, use <a href="#/docs/app/guides/redirecting#redirects-in-nextconfigjs"><code>next.config.js</code></a> or <a href="#/docs/app/guides/redirecting#nextresponseredirect-in-proxy">Proxy</a>.</li>
</ul>
</blockquote>
<p>See the <a href="#/docs/app/api-reference/functions/redirect"><code>redirect</code> API reference</a> for more information.</p>
<h2 id="permanentredirect-function"><code>permanentRedirect</code> function</h2>
<p>The <code>permanentRedirect</code> function allows you to <strong>permanently</strong> redirect the user to another URL. You can call <code>permanentRedirect</code> in <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a>, <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>, and <a href="#/docs/app/getting-started/mutating-data">Server Functions</a>.</p>
<p><code>permanentRedirect</code> is often used after a mutation or event that changes an entity's canonical URL, such as updating a user's profile URL after they change their username:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { permanentRedirect } from 'next/navigation'
import { revalidateTag } from 'next/cache'

export async function updateUsername(username: string, formData: FormData) {
  try {
    // Call database
  } catch (error) {
    // Handle errors
  }

  revalidateTag('username', 'max') // Update all references to the username
  permanentRedirect(\`/profile/\${username}\`) // Navigate to the new user profile
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { permanentRedirect } from 'next/navigation'
import { revalidateTag } from 'next/cache'

export async function updateUsername(username, formData) {
  try {
    // Call database
  } catch (error) {
    // Handle errors
  }

  revalidateTag('username', 'max') // Update all references to the username
  permanentRedirect(\`/profile/\${username}\`) // Navigate to the new user profile
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>In a Server Action, <code>permanentRedirect</code> performs a client-side navigation when JavaScript is available. Without JavaScript, the form submission uses a 303 (See Other). In other contexts, <code>permanentRedirect</code> uses a 308 (Permanent Redirect).</li>
<li><code>permanentRedirect</code> also accepts absolute URLs and can be used to redirect to external links.</li>
<li>If you'd like to redirect before the render process, use <a href="#/docs/app/guides/redirecting#redirects-in-nextconfigjs"><code>next.config.js</code></a> or <a href="#/docs/app/guides/redirecting#nextresponseredirect-in-proxy">Proxy</a>.</li>
</ul>
</blockquote>
<p>See the <a href="#/docs/app/api-reference/functions/permanentRedirect"><code>permanentRedirect</code> API reference</a> for more information.</p>
<h2 id="userouter-hook"><code>useRouter()</code> hook</h2>
<p>If you need to redirect inside an event handler in a Client Component, you can use the <code>push</code> method from the <code>useRouter</code> hook. For example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.push('/dashboard')}&gt;
      Dashboard
    &lt;/button&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.push('/dashboard')}&gt;
      Dashboard
    &lt;/button&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>If you don't need to programmatically navigate a user, you should use a <a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code></a> component.</li>
</ul>
</blockquote>
<p>See the <a href="#/docs/app/api-reference/functions/use-router"><code>useRouter</code> API reference</a> for more information.</p>
<h2 id="redirects-in-nextconfigjs"><code>redirects</code> in <code>next.config.js</code></h2>
<p>The <code>redirects</code> option in the <code>next.config.js</code> file allows you to redirect an incoming request path to a different destination path. This is useful when you change the URL structure of pages or have a list of redirects that are known ahead of time.</p>
<p><code>redirects</code> supports <a href="#/docs/app/api-reference/config/next-config-js/redirects#path-matching">path</a>, <a href="#/docs/app/api-reference/config/next-config-js/redirects#header-cookie-and-query-matching">header, cookie, and query matching</a>, giving you the flexibility to redirect users based on an incoming request.</p>
<p>To use <code>redirects</code>, add the option to your <code>next.config.js</code> file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Basic redirect
      {
        source: '/about',
        destination: '/',
        permanent: true,
      },
      // Wildcard path matching
      {
        source: '/blog/:slug',
        destination: '/news/:slug',
        permanent: true,
      },
    ]
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  async redirects() {
    return [
      // Basic redirect
      {
        source: '/about',
        destination: '/',
        permanent: true,
      },
      // Wildcard path matching
      {
        source: '/blog/:slug',
        destination: '/news/:slug',
        permanent: true,
      },
    ]
  },
}</code></pre>
<p>See the <a href="#/docs/app/api-reference/config/next-config-js/redirects"><code>redirects</code> API reference</a> for more information.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><code>redirects</code> can return a 307 (Temporary Redirect) or 308 (Permanent Redirect) status code with the <code>permanent</code> option.</li>
<li><code>redirects</code> may have a limit on platforms. For example, on Vercel, there's a limit of 1,024 redirects. To manage a large number of redirects (1000+), consider creating a custom solution using <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a>. See <a href="#/docs/app/guides/redirecting#managing-redirects-at-scale-advanced">managing redirects at scale</a> for more.</li>
<li><code>redirects</code> runs <strong>before</strong> Proxy.</li>
</ul>
</blockquote>
<h2 id="nextresponseredirect-in-proxy"><code>NextResponse.redirect</code> in Proxy</h2>
<p>Proxy allows you to run code before a request is completed. Then, based on the incoming request, redirect to a different URL using <code>NextResponse.redirect</code>. This is useful if you want to redirect users based on a condition (e.g. authentication, session management, etc) or have <a href="#/docs/app/guides/redirecting#managing-redirects-at-scale-advanced">a large number of redirects</a>.</p>
<p>For example, to redirect the user to a <code>/login</code> page if they are not authenticated:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse, NextRequest } from 'next/server'
import { authenticate } from 'auth-provider'

export function proxy(request: NextRequest) {
  const isAuthenticated = authenticate(request)

  // If the user is authenticated, continue as normal
  if (isAuthenticated) {
    return NextResponse.next()
  }

  // Redirect to login page if not authenticated
  return NextResponse.redirect(new URL('/login', request.url))
}

export const config = {
  matcher: '/dashboard/:path*',
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'
import { authenticate } from 'auth-provider'

export function proxy(request) {
  const isAuthenticated = authenticate(request)

  // If the user is authenticated, continue as normal
  if (isAuthenticated) {
    return NextResponse.next()
  }

  // Redirect to login page if not authenticated
  return NextResponse.redirect(new URL('/login', request.url))
}

export const config = {
  matcher: '/dashboard/:path*',
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Proxy runs <strong>after</strong> <code>redirects</code> in <code>next.config.js</code> and <strong>before</strong> rendering.</li>
</ul>
</blockquote>
<p>See the <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a> documentation for more information.</p>
<h2 id="managing-redirects-at-scale-advanced">Managing redirects at scale (advanced)</h2>
<p>To manage a large number of redirects (1000+), you may consider creating a custom solution using Proxy. This allows you to handle redirects programmatically without having to redeploy your application.</p>
<p>To do this, you'll need to consider:</p>
<ol>
<li>Creating and storing a redirect map.</li>
<li>Optimizing data lookup performance.</li>
</ol>
<blockquote>
<p><strong>Next.js Example</strong>: See our <a href="https://redirects-bloom-filter.vercel.app/">Proxy with Bloom filter</a> example for an implementation of the recommendations below.</p>
</blockquote>
<h3 id="1-creating-and-storing-a-redirect-map">1. Creating and storing a redirect map</h3>
<p>A redirect map is a list of redirects that you can store in a database (usually a key-value store) or JSON file.</p>
<p>Consider the following data structure:</p>
<pre data-lang="json"><code>{
  "/old": {
    "destination": "/new",
    "permanent": true
  },
  "/blog/post-old": {
    "destination": "/blog/post-new",
    "permanent": true
  }
}</code></pre>
<p>In <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a>, you can read from a database such as Vercel's <a href="https://vercel.com/docs/global-config/get-started">Global Config</a> or <a href="https://vercel.com/docs/redis">Redis</a>, and redirect the user based on the incoming request:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse, NextRequest } from 'next/server'
import { get } from '@vercel/global-config'

type RedirectEntry = {
  destination: string
  permanent: boolean
}

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  const redirectData = await get(pathname)

  if (redirectData &amp;&amp; typeof redirectData === 'string') {
    const redirectEntry: RedirectEntry = JSON.parse(redirectData)
    const statusCode = redirectEntry.permanent ? 308 : 307
    return NextResponse.redirect(redirectEntry.destination, statusCode)
  }

  // No redirect found, continue without redirecting
  return NextResponse.next()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'
import { get } from '@vercel/global-config'

export async function proxy(request) {
  const pathname = request.nextUrl.pathname
  const redirectData = await get(pathname)

  if (redirectData &amp;&amp; typeof redirectData === 'string') {
    const redirectEntry = JSON.parse(redirectData)
    const statusCode = redirectEntry.permanent ? 308 : 307
    return NextResponse.redirect(redirectEntry.destination, statusCode)
  }

  // No redirect found, continue without redirecting
  return NextResponse.next()
}</code></pre>
<h3 id="2-optimizing-data-lookup-performance">2. Optimizing data lookup performance</h3>
<p>Reading a large dataset for every incoming request can be slow and expensive. There are two ways you can optimize data lookup performance:</p>
<ul>
<li>Use a database that is optimized for fast reads</li>
<li>Use a data lookup strategy such as a <a href="https://en.wikipedia.org/wiki/Bloom_filter">Bloom filter</a> to efficiently check if a redirect exists <strong>before</strong> reading the larger redirects file or database.</li>
</ul>
<p>Considering the previous example, you can import a generated bloom filter file into Proxy, then, check if the incoming request pathname exists in the bloom filter.</p>
<p>If it does, forward the request to a <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>  which will check the actual file and redirect the user to the appropriate URL. This avoids importing a large redirects file into Proxy, which can slow down every incoming request.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="proxy.ts"'><code>import { NextResponse, NextRequest } from 'next/server'
import { ScalableBloomFilter } from 'bloom-filters'
import GeneratedBloomFilter from './redirects/bloom-filter.json'

type RedirectEntry = {
  destination: string
  permanent: boolean
}

// Initialize bloom filter from a generated JSON file
const bloomFilter = ScalableBloomFilter.fromJSON(GeneratedBloomFilter as any)

export async function proxy(request: NextRequest) {
  // Get the path for the incoming request
  const pathname = request.nextUrl.pathname

  // Check if the path is in the bloom filter
  if (bloomFilter.has(pathname)) {
    // Forward the pathname to the Route Handler
    const api = new URL(
      \`/api/redirects?pathname=\${encodeURIComponent(request.nextUrl.pathname)}\`,
      request.nextUrl.origin
    )

    try {
      // Fetch redirect data from the Route Handler
      const redirectData = await fetch(api)

      if (redirectData.ok) {
        const redirectEntry: RedirectEntry | undefined =
          await redirectData.json()

        if (redirectEntry) {
          // Determine the status code
          const statusCode = redirectEntry.permanent ? 308 : 307

          // Redirect to the destination
          return NextResponse.redirect(redirectEntry.destination, statusCode)
        }
      }
    } catch (error) {
      console.error(error)
    }
  }

  // No redirect found, continue the request without redirecting
  return NextResponse.next()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'
import { ScalableBloomFilter } from 'bloom-filters'
import GeneratedBloomFilter from './redirects/bloom-filter.json'

// Initialize bloom filter from a generated JSON file
const bloomFilter = ScalableBloomFilter.fromJSON(GeneratedBloomFilter)

export async function proxy(request) {
  // Get the path for the incoming request
  const pathname = request.nextUrl.pathname

  // Check if the path is in the bloom filter
  if (bloomFilter.has(pathname)) {
    // Forward the pathname to the Route Handler
    const api = new URL(
      \`/api/redirects?pathname=\${encodeURIComponent(request.nextUrl.pathname)}\`,
      request.nextUrl.origin
    )

    try {
      // Fetch redirect data from the Route Handler
      const redirectData = await fetch(api)

      if (redirectData.ok) {
        const redirectEntry = await redirectData.json()

        if (redirectEntry) {
          // Determine the status code
          const statusCode = redirectEntry.permanent ? 308 : 307

          // Redirect to the destination
          return NextResponse.redirect(redirectEntry.destination, statusCode)
        }
      }
    } catch (error) {
      console.error(error)
    }
  }

  // No redirect found, continue the request without redirecting
  return NextResponse.next()
}</code></pre>
<p>Then, in the Route Handler:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/redirects/route.ts"'><code>import { NextRequest, NextResponse } from 'next/server'
import redirects from '@/app/redirects/redirects.json'

type RedirectEntry = {
  destination: string
  permanent: boolean
}

export function GET(request: NextRequest) {
  const pathname = request.nextUrl.searchParams.get('pathname')
  if (!pathname) {
    return new Response('Bad Request', { status: 400 })
  }

  // Get the redirect entry from the redirects.json file
  const redirect = (redirects as Record&lt;string, RedirectEntry&gt;)[pathname]

  // Account for bloom filter false positives
  if (!redirect) {
    return new Response('No redirect', { status: 400 })
  }

  // Return the redirect entry
  return NextResponse.json(redirect)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/redirects/route.js"'><code>import { NextResponse } from 'next/server'
import redirects from '@/app/redirects/redirects.json'

export function GET(request) {
  const pathname = request.nextUrl.searchParams.get('pathname')
  if (!pathname) {
    return new Response('Bad Request', { status: 400 })
  }

  // Get the redirect entry from the redirects.json file
  const redirect = redirects[pathname]

  // Account for bloom filter false positives
  if (!redirect) {
    return new Response('No redirect', { status: 400 })
  }

  // Return the redirect entry
  return NextResponse.json(redirect)
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>To generate a bloom filter, you can use a library like <a href="https://www.npmjs.com/package/bloom-filters"><code>bloom-filters</code></a>.</li>
<li>You should validate requests made to your Route Handler to prevent malicious requests.</li>
</ul>
</blockquote>
<ul>
<li><a href="#/docs/app/api-reference/functions/redirect">redirect</a>: API Reference for the redirect function.</li>
<li><a href="#/docs/app/api-reference/functions/permanentRedirect">permanentRedirect</a>: API Reference for the permanentRedirect function.</li>
<li><a href="#/docs/app/api-reference/file-conventions/proxy">proxy.js</a>: API reference for the proxy.js file.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/redirects">redirects</a>: Add redirects to your Next.js app.</li>
</ul>
`
})
