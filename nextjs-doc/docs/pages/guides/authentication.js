registerDocument("/docs/pages/guides/authentication", {
  ko: `<p>인증은 애플리케이션의 데이터를 보호하는 데 중요합니다. 이 페이지는 auth를 구현하기 위해 React와 Next.js 기능을 통해 안내합니다.</p>
<p>시작하기 전에 프로세스를 세 가지 개념으로 깰 수 있습니다.</p>
<ol>
<li><a href="#/docs/pages/guides/authentication#authentication">인증</a>: 사용자가 누구인지 그들이 말하는지 검증합니다. 사용자가 사용자의 ID와 비밀번호와 같은 무언가를 증명하는 데 필요한 사용자를 요구합니다.</li>
<li><a href="#/docs/pages/guides/authentication#session-management">Session Management</a>: 요청을 통해 사용자의 오스틴 상태를 추적합니다.</li>
<li>권한: 경로와 데이터를 정의하여 사용자를 액세스할 수 있습니다. <a href="#/docs/pages/guides/authentication#authorization">↗ Authorization</a></li>
</ol>
<p>이 다이어그램은 React와 Next.js 기능을 사용하여 인증 흐름을 보여줍니다.</p>
<p><img alt="Diagram showing the authentication flow with React and Next.js features" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/authentication-overview-new.png"/></p>
<p>이 페이지의 예는 기본적인 사용자 이름과 비밀번호 auth를 통해 교육 목적으로 걸어갑니다. 사용자 정의 오우스 솔루션을 구현할 수 있지만, 보안과 단순성을 위해 인증 라이브러리를 사용하는 것이 좋습니다. 이 제안은 인증, 세션 관리, 인증 및 권한뿐만 아니라 소셜 로그인, 멀티 팩터 인증 및 역할 기반 액세스 제어와 같은 추가 기능을 위한 내장 솔루션입니다. <a href="#/docs/pages/guides/authentication#auth-libraries">Auth Libraries</a> 섹션에서 목록을 찾을 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Cache 컴포넌트가 활성화되어 세션 및 캐싱을 읽는 데 필요한 데이터를 따르십시오. Cache 컴포넌트와 인증 참조. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a> <a href="#/docs/app/guides/authentication-with-cache-components">↗ Authentication with Cache Components</a></p>
</blockquote>
<h2 id="authentication">인증</h2>
<p>로그인/또는 로그인 양식을 구현하는 단계는 다음과 같습니다.</p>
<ol>
<li>사용자들은 양식을 통해 자격 증명을 제출합니다.</li>
<li>양식은 API 경로에 의해 처리되는 요청을 보냅니다.</li>
<li>성공적인 검증에, 프로세스가 완료되면, 사용자의 성공적인 인증을 나타냅니다.</li>
<li>인증이 실패한 경우, 오류 메시지가 표시됩니다.</li>
</ol>
<p>사용자가 자격 증명을 입력 할 수 있는 로그인 양식을 고려하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/login.tsx"'><code>import type { SubmitEvent } from 'react'
import { useRouter } from 'next/router'

export default function LoginPage() {
  const router = useRouter()

  async function handleSubmit(event: SubmitEvent&lt;HTMLFormElement&gt;) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = formData.get('email')
    const password = formData.get('password')

    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })

    if (response.ok) {
      router.push('/profile')
    } else {
      // Handle errors
    }
  }

  return (
    &lt;form onSubmit={handleSubmit}&gt;
      &lt;input type="email" name="email" placeholder="Email" required /&gt;
      &lt;input type="password" name="password" placeholder="Password" required /&gt;
      &lt;button type="submit"&gt;Login&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/login.jsx"'><code>import { useRouter } from 'next/router'

export default function LoginPage() {
  const router = useRouter()

  async function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = formData.get('email')
    const password = formData.get('password')

    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })

    if (response.ok) {
      router.push('/profile')
    } else {
      // Handle errors
    }
  }

  return (
    &lt;form onSubmit={handleSubmit}&gt;
      &lt;input type="email" name="email" placeholder="Email" required /&gt;
      &lt;input type="password" name="password" placeholder="Password" required /&gt;
      &lt;button type="submit"&gt;Login&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>위의 양식에는 사용자의 이메일 및 암호를 캡처하기위한 두 입력 필드가 있습니다. 제출시 POST 요청을 API 경로 (<code>/api/auth/login</code>)에 보낼 수있는 기능을 트리거합니다.</p>
<p>API 경로에서 인증 제공자의 API를 호출하여 인증 처리 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/auth/login.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'
import { signIn } from '@/auth'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const { email, password } = req.body
    await signIn('credentials', { email, password })

    res.status(200).json({ success: true })
  } catch (error) {
    if (error.type === 'CredentialsSignin') {
      res.status(401).json({ error: 'Invalid credentials.' })
    } else {
      res.status(500).json({ error: 'Something went wrong.' })
    }
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/auth/login.js"'><code>import { signIn } from '@/auth'

export default async function handler(req, res) {
  try {
    const { email, password } = req.body
    await signIn('credentials', { email, password })

    res.status(200).json({ success: true })
  } catch (error) {
    if (error.type === 'CredentialsSignin') {
      res.status(401).json({ error: 'Invalid credentials.' })
    } else {
      res.status(500).json({ error: 'Something went wrong.' })
    }
  }
}</code></pre>
<h2 id="session-management">세션 관리</h2>
<p>세션 관리는 사용자의 인증 상태가 요청을 통해 보존된다는 것을 보장합니다. 세션이나 토큰을 생성, 저장, 상쾌하고 삭제하는 것이 포함됩니다.</p>
<p>두 가지 유형의 세션이 있습니다.</p>
<ol>
<li><a href="#/docs/pages/guides/authentication#stateless-sessions">Stateless</a>: Session data (또는 토큰)는 브라우저의 쿠키에 저장됩니다. 쿠키는 각 요청으로 전송되며, 세션을 서버에서 확인 할 수 있습니다. 이 방법은 간단합니다. 그러나 제대로 구현되지 않는 경우 덜 안전 할 수 있습니다.</li>
<li>데이터베이스: 세션 데이터는 데이터베이스에 저장되며, 사용자의 브라우저는 암호화된 세션 ID를 수신하는 것입니다. 이 방법은 더 안전하지만 복잡한 서버 리소스를 사용할 수 있습니다. <a href="#/docs/pages/guides/authentication#database-sessions">↗ Database</a></li>
</ol>
<blockquote>
<p>알아 두기</p>
<p>방법, 또는 둘 다 사용할 수 있지만, Iron-session 또는 <a href="https://github.com/panva/jose">Jose</a>와 같은 세션 관리 라이브러리를 사용하는 것이 좋습니다. <a href="https://github.com/vvo/iron-session">↗ iron-session</a></p>
</blockquote>
<h3 id="stateless-sessions">Stateless Sessions</h3>
<h4 id="setting-and-deleting-cookies">쿠키 설정 및 삭제</h4>
<p>API Route를 사용하여 서버의 쿠키로 세션을 설정할 수 있습니다. <a href="#/docs/pages/building-your-application/routing/api-routes">↗ API 라우트</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/login.ts"'><code>import { serialize } from 'cookie'
import type { NextApiRequest, NextApiResponse } from 'next'
import { encrypt } from '@/app/lib/session'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const sessionData = req.body
  const encryptedSessionData = encrypt(sessionData)

  const cookie = serialize('session', encryptedSessionData, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // One week
    path: '/',
  })
  res.setHeader('Set-Cookie', cookie)
  res.status(200).json({ message: 'Successfully set cookie!' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/login.js"'><code>import { serialize } from 'cookie'
import { encrypt } from '@/app/lib/session'

export default function handler(req, res) {
  const sessionData = req.body
  const encryptedSessionData = encrypt(sessionData)

  const cookie = serialize('session', encryptedSessionData, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // One week
    path: '/',
  })
  res.setHeader('Set-Cookie', cookie)
  res.status(200).json({ message: 'Successfully set cookie!' })
}</code></pre>
<h3 id="database-sessions">Database Sessions</h3>
<p>데이터베이스 세션을 만들고 관리하려면 다음 단계를 따르셔야합니다.</p>
<ol>
<li>데이터베이스에서 세션 및 데이터를 저장하기 위해 테이블을 작성하십시오 (또는 Auth Library가 이것을 처리하는 경우 확인).</li>
<li>삽입, 업데이트 및 삭제 세션에 기능 구현</li>
<li>사용자의 브라우저에서 저장하기 전에 세션 ID를 암호화하고 동기화에 데이터베이스 및 쿠키 유지를 보장합니다 (이 옵션이지만 <a href="#/docs/pages/guides/authentication#optimistic-checks-with-proxy-optional">프록시</a>에서 낙관적 오순 검사를 권장).</li>
</ol>
<p>Server에서 세션 만들기</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/create-session.ts"'><code>import db from '../../lib/db'
import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const user = req.body
    const sessionId = generateSessionId()
    await db.insertSession({
      sessionId,
      userId: user.id,
      createdAt: new Date(),
    })

    res.status(200).json({ sessionId })
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/create-session.js"'><code>import db from '../../lib/db'

export default async function handler(req, res) {
  try {
    const user = req.body
    const sessionId = generateSessionId()
    await db.insertSession({
      sessionId,
      userId: user.id,
      createdAt: new Date(),
    })

    res.status(200).json({ sessionId })
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' })
  }
}</code></pre>
<h2 id="authorization">Authorization</h2>
<p>사용자가 인증되고 세션이 생성되면 사용자가 액세스 할 수 있는 기능을 제어 할 수 있습니다.</p>
<p>인증 확인의 두 가지 주요 유형이 있습니다.</p>
<ol>
<li>Optimistic: 사용자가 경로에 접근하거나 쿠키에 저장된 세션 데이터를 사용하여 작업을 수행 할 수 있는지 확인하십시오. 이 체크는 빠른 작업에 유용합니다. 표시/숨겨진 UI 요소 또는 사용자가 권한을 기반으로하는 리디렉션.</li>
<li>Secure: 사용자가 경로에 액세스하거나 데이터베이스에 저장된 세션 데이터를 사용하여 작업을 수행 할 수 있는지 확인하십시오. 이 체크는 더 안전하며 민감한 데이터 또는 행동에 대한 액세스를 요구하는 작업에 사용됩니다.</li>
</ol>
<p>두 경우, 우리는 추천합니다:</p>
<ul>
<li><a href="#/docs/pages/guides/authentication#creating-a-data-access-layer-dal">Data Access Layer</a>를 작성하여 인증 논리를 집중</li>
<li>Data Transfer Objects(DTO)를 사용하여 필요한 데이터를 반환합니다. <a href="#/docs/app/guides/authentication#using-data-transfer-objects-dto">↗ Data Transfer Objects (DTO)</a></li>
<li>선택적으로 <a href="#/docs/pages/guides/authentication#optimistic-checks-with-proxy-optional">Proxy</a>를 사용하여 낙관적인 체크를 수행합니다.</li>
</ul>
<h3 id="optimistic-checks-with-proxy-optional">프록시(선택)로 최적화된 체크</h3>
<p><a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>를 사용하고 사용자가 권한을 기반으로하는 일부 경우가 있습니다.</p>
<ul>
<li>최적화된 체크를 수행하기 위해. 프록시는 모든 경로에서 실행되므로 리다이렉트 로직 및 사전 필터 권한 사용자를 집중시키는 좋은 방법입니다.</li>
<li>사용자 간의 데이터를 공유하는 정적 경로를 보호하려면 (예 : paywall 뒤에 내용).</li>
</ul>
<p>그러나 프록시는 사전표현된 루트를 포함한 모든 경로에서 실행되므로, 쿠키(최적 검사)에서 세션을 읽는 것이 중요합니다. 데이터베이스를 방지하기 위해 성능 문제를 방지합니다. <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">↗ prefetched</a></p>
<p>예를 들어</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="proxy.ts"'><code>import { NextRequest, NextResponse } from 'next/server'
import { decrypt } from '@/app/lib/session'
import { cookies } from 'next/headers'

// 1. Specify protected and public routes
const protectedRoutes = ['/dashboard']
const publicRoutes = ['/login', '/signup', '/']

export default async function proxy(req: NextRequest) {
  // 2. Check if the current route is protected or public
  const path = req.nextUrl.pathname
  const isProtectedRoute = protectedRoutes.includes(path)
  const isPublicRoute = publicRoutes.includes(path)

  // 3. Decrypt the session from the cookie
  const cookie = (await cookies()).get('session')?.value
  const session = await decrypt(cookie)

  // 4. Redirect to /login if the user is not authenticated
  if (isProtectedRoute &amp;&amp; !session?.userId) {
    return NextResponse.redirect(new URL('/login', req.nextUrl))
  }

  // 5. Redirect to /dashboard if the user is authenticated
  if (
    isPublicRoute &amp;&amp;
    session?.userId &amp;&amp;
    !req.nextUrl.pathname.startsWith('/dashboard')
  ) {
    return NextResponse.redirect(new URL('/dashboard', req.nextUrl))
  }

  return NextResponse.next()
}

// Routes Proxy should not run on
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\\\.png$).*)'],
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'
import { decrypt } from '@/app/lib/session'
import { cookies } from 'next/headers'

// 1. Specify protected and public routes
const protectedRoutes = ['/dashboard']
const publicRoutes = ['/login', '/signup', '/']

export default async function proxy(req) {
  // 2. Check if the current route is protected or public
  const path = req.nextUrl.pathname
  const isProtectedRoute = protectedRoutes.includes(path)
  const isPublicRoute = publicRoutes.includes(path)

  // 3. Decrypt the session from the cookie
  const cookie = (await cookies()).get('session')?.value
  const session = await decrypt(cookie)

  // 5. Redirect to /login if the user is not authenticated
  if (isProtectedRoute &amp;&amp; !session?.userId) {
    return NextResponse.redirect(new URL('/login', req.nextUrl))
  }

  // 6. Redirect to /dashboard if the user is authenticated
  if (
    isPublicRoute &amp;&amp;
    session?.userId &amp;&amp;
    !req.nextUrl.pathname.startsWith('/dashboard')
  ) {
    return NextResponse.redirect(new URL('/dashboard', req.nextUrl))
  }

  return NextResponse.next()
}

// Routes Proxy should not run on
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\\\.png$).*)'],
}</code></pre>
<p>프록시는 초기 검사에 유용 할 수 있지만 데이터 보호에 방어의 유일한 라인이 될 수 없습니다. 보안 검사의 대다수는 데이터 소스에 가능한 한 닫히기로 수행되어야하며 데이터 액세스 레이어를 더 많은 정보를 참조하십시오. <a href="#/docs/pages/guides/authentication#creating-a-data-access-layer-dal">↗ Data Access Layer</a></p>
<blockquote>
<p><strong>Tips:</strong></p>
<ul>
<li>프록시에서 <code>req.cookies.get('session')?.value</code>을 사용하여 쿠키를 읽을 수 있습니다.</li>
<li>프록시는 Node.js runtime을 사용하며 Auth 라이브러리 및 세션 관리 라이브러리가 호환되는지 확인하십시오.</li>
<li>프록시의 <code>matcher</code> 속성을 사용하여 프록시가 실행되어야하는 경로를 지정할 수 있습니다. 그러나, auth, 그것은 모든 루트에서 권장 프록시 실행입니다.</li>
</ul>
</blockquote>
<h3 id="creating-a-data-access-layer-dal">Data Access Layer(DAL) 만들기</h3>
<h4 id="protecting-api-routes">API 루트 보호</h4>
<p>다음 API Routes.js는 서버 측 논리 및 데이터 관리 처리에 필수적입니다. 이 루트를 안전하게 보호하는 것이 중요합니다. 공인된 사용자만이 특정 기능을 액세스할 수 있습니다. 이 약관은 사용자의 인증 상태와 역할 기반 권한을 검증하는 것입니다.</p>
<p>API Route를 확보하는 예입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/route.ts"'><code>import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getSession(req)

  // Check if the user is authenticated
  if (!session) {
    res.status(401).json({
      error: 'User is not authenticated',
    })
    return
  }

  // Check if the user has the 'admin' role
  if (session.user.role !== 'admin') {
    res.status(401).json({
      error: 'Unauthorized access: User does not have admin privileges.',
    })
    return
  }

  // Proceed with the route for authorized users
  // ... implementation of the API Route
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/route.js"'><code>export default async function handler(req, res) {
  const session = await getSession(req)

  // Check if the user is authenticated
  if (!session) {
    res.status(401).json({
      error: 'User is not authenticated',
    })
    return
  }

  // Check if the user has the 'admin' role
  if (session.user.role !== 'admin') {
    res.status(401).json({
      error: 'Unauthorized access: User does not have admin privileges.',
    })
    return
  }

  // Proceed with the route for authorized users
  // ... implementation of the API Route
}</code></pre>
<p>이 예제는 인증 및 승인을위한 두 계층 보안 검사로 API Route를 보여줍니다. 이 세션의 첫 번째 체크는, 그 후에 로그인된 사용자가 'admin'인지 확인합니다. 이 접근법은 보안 접근을 보장하고, 인증된 사용자에 제한되어, 요청 처리에 대한 강력한 보안을 유지한다.</p>
<h2 id="resources">지원하다</h2>
<p>이제 Next.js에서 인증에 대해 배운 것을 배웠습니다. 다음은 안전한 인증 및 세션 관리 구현을 돕기 위해 Next.js 호환 라이브러리 및 리소스입니다.</p>
<h3 id="auth-libraries">Auth Libraries</h3>
<ul>
<li><a href="https://auth0.com/docs/quickstart/webapp/nextjs">Auth0</a></li>
<li><a href="https://www.better-auth.com/docs/integrations/next">더 나은 Auth</a></li>
<li><a href="https://clerk.com/docs/quickstarts/nextjs">Clerk</a></li>
<li><a href="https://docs.descope.com/getting-started/nextjs">Descope</a></li>
<li><a href="https://kinde.com/docs/developer-tools/nextjs-sdk">Kinde</a></li>
<li><a href="https://docs.logto.io/quick-starts/next-app-router">Logto</a></li>
<li><a href="https://authjs.dev/getting-started/installation?framework=next.js">NextAuth.js</a></li>
<li><a href="https://www.ory.sh/docs/getting-started/integrate-auth/nextjs">Ory</a></li>
<li><a href="https://docs.stack-auth.com/getting-started/setup">스택 Auth</a></li>
<li><a href="https://supabase.com/docs/guides/getting-started/quickstarts/nextjs">Supabase</a></li>
<li><a href="https://stytch.com/docs/guides/quickstarts/nextjs">Stytch</a></li>
<li><a href="https://workos.com/docs/user-management/nextjs">WorkOS</a></li>
</ul>
<h3 id="session-management-libraries">Session Management Libraries</h3>
<ul>
<li><a href="https://github.com/vvo/iron-session">Iron Session</a></li>
<li><a href="https://github.com/panva/jose">(주)제이</a></li>
</ul>
<h2 id="further-reading">더 읽기</h2>
<p>인증 및 보안에 대한 학습을 계속하려면 다음 리소스를 확인하십시오.</p>
<ul>
<li><a href="https://nextjs.org/blog/security-nextjs-server-components-actions">Next.js에서 보안에 대해 생각하는 방법</a></li>
<li><a href="https://vercel.com/guides/understanding-xss-attacks">XSS 공격 이해</a></li>
<li><a href="https://vercel.com/guides/understanding-csrf-attacks">CSRF 공격을 이해하는 데</a></li>
<li><a href="https://thecopenhagenbook.com/">코펜하겐 북</a></li>
</ul>
`,
  en: `<p>Understanding authentication is crucial for protecting your application's data. This page will guide you through what React and Next.js features to use to implement auth.</p>
<p>Before starting, it helps to break down the process into three concepts:</p>
<ol>
<li><strong><a href="#/docs/pages/guides/authentication#authentication">Authentication</a></strong>: Verifies if the user is who they say they are. It requires the user to prove their identity with something they have, such as a username and password.</li>
<li><strong><a href="#/docs/pages/guides/authentication#session-management">Session Management</a></strong>: Tracks the user's auth state across requests.</li>
<li><strong><a href="#/docs/pages/guides/authentication#authorization">Authorization</a></strong>: Decides what routes and data the user can access.</li>
</ol>
<p>This diagram shows the authentication flow using React and Next.js features:</p>
<p><img alt="Diagram showing the authentication flow with React and Next.js features" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/authentication-overview-new.png"/></p>
<p>The examples on this page walk through basic username and password auth for educational purposes. While you can implement a custom auth solution, for increased security and simplicity, we recommend using an authentication library. These offer built-in solutions for authentication, session management, and authorization, as well as additional features such as social logins, multi-factor authentication, and role-based access control. You can find a list in the <a href="#/docs/pages/guides/authentication#auth-libraries">Auth Libraries</a> section.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>With <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> enabled, reading the session and caching per-user data follow specific rules. See <a href="#/docs/app/guides/authentication-with-cache-components">Authentication with Cache Components</a>.</p>
</blockquote>
<h2 id="authentication">Authentication</h2>
<p>Here are the steps to implement a sign-up and/or login form:</p>
<ol>
<li>The user submits their credentials through a form.</li>
<li>The form sends a request that is handled by an API route.</li>
<li>Upon successful verification, the process is completed, indicating the user's successful authentication.</li>
<li>If verification is unsuccessful, an error message is shown.</li>
</ol>
<p>Consider a login form where users can input their credentials:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/login.tsx"'><code>import type { SubmitEvent } from 'react'
import { useRouter } from 'next/router'

export default function LoginPage() {
  const router = useRouter()

  async function handleSubmit(event: SubmitEvent&lt;HTMLFormElement&gt;) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = formData.get('email')
    const password = formData.get('password')

    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })

    if (response.ok) {
      router.push('/profile')
    } else {
      // Handle errors
    }
  }

  return (
    &lt;form onSubmit={handleSubmit}&gt;
      &lt;input type="email" name="email" placeholder="Email" required /&gt;
      &lt;input type="password" name="password" placeholder="Password" required /&gt;
      &lt;button type="submit"&gt;Login&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/login.jsx"'><code>import { useRouter } from 'next/router'

export default function LoginPage() {
  const router = useRouter()

  async function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = formData.get('email')
    const password = formData.get('password')

    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })

    if (response.ok) {
      router.push('/profile')
    } else {
      // Handle errors
    }
  }

  return (
    &lt;form onSubmit={handleSubmit}&gt;
      &lt;input type="email" name="email" placeholder="Email" required /&gt;
      &lt;input type="password" name="password" placeholder="Password" required /&gt;
      &lt;button type="submit"&gt;Login&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>The form above has two input fields for capturing the user's email and password. On submission, it triggers a function that sends a POST request to an API route (<code>/api/auth/login</code>).</p>
<p>You can then call your Authentication Provider's API in the API route to handle authentication:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/auth/login.ts"'><code>import type { NextApiRequest, NextApiResponse } from 'next'
import { signIn } from '@/auth'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const { email, password } = req.body
    await signIn('credentials', { email, password })

    res.status(200).json({ success: true })
  } catch (error) {
    if (error.type === 'CredentialsSignin') {
      res.status(401).json({ error: 'Invalid credentials.' })
    } else {
      res.status(500).json({ error: 'Something went wrong.' })
    }
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/auth/login.js"'><code>import { signIn } from '@/auth'

export default async function handler(req, res) {
  try {
    const { email, password } = req.body
    await signIn('credentials', { email, password })

    res.status(200).json({ success: true })
  } catch (error) {
    if (error.type === 'CredentialsSignin') {
      res.status(401).json({ error: 'Invalid credentials.' })
    } else {
      res.status(500).json({ error: 'Something went wrong.' })
    }
  }
}</code></pre>
<h2 id="session-management">Session Management</h2>
<p>Session management ensures that the user's authenticated state is preserved across requests. It involves creating, storing, refreshing, and deleting sessions or tokens.</p>
<p>There are two types of sessions:</p>
<ol>
<li><a href="#/docs/pages/guides/authentication#stateless-sessions"><strong>Stateless</strong></a>: Session data (or a token) is stored in the browser's cookies. The cookie is sent with each request, allowing the session to be verified on the server. This method is simpler, but can be less secure if not implemented correctly.</li>
<li><a href="#/docs/pages/guides/authentication#database-sessions"><strong>Database</strong></a>: Session data is stored in a database, with the user's browser only receiving the encrypted session ID. This method is more secure, but can be complex and use more server resources.</li>
</ol>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>While you can use either method, or both, we recommend using a session management library such as <a href="https://github.com/vvo/iron-session">iron-session</a> or <a href="https://github.com/panva/jose">Jose</a>.</p>
</blockquote>
<h3 id="stateless-sessions">Stateless Sessions</h3>
<h4 id="setting-and-deleting-cookies">Setting and deleting cookies</h4>
<p>You can use <a href="#/docs/pages/building-your-application/routing/api-routes">API Routes</a> to set the session as a cookie on the server:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/login.ts"'><code>import { serialize } from 'cookie'
import type { NextApiRequest, NextApiResponse } from 'next'
import { encrypt } from '@/app/lib/session'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const sessionData = req.body
  const encryptedSessionData = encrypt(sessionData)

  const cookie = serialize('session', encryptedSessionData, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // One week
    path: '/',
  })
  res.setHeader('Set-Cookie', cookie)
  res.status(200).json({ message: 'Successfully set cookie!' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/login.js"'><code>import { serialize } from 'cookie'
import { encrypt } from '@/app/lib/session'

export default function handler(req, res) {
  const sessionData = req.body
  const encryptedSessionData = encrypt(sessionData)

  const cookie = serialize('session', encryptedSessionData, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // One week
    path: '/',
  })
  res.setHeader('Set-Cookie', cookie)
  res.status(200).json({ message: 'Successfully set cookie!' })
}</code></pre>
<h3 id="database-sessions">Database Sessions</h3>
<p>To create and manage database sessions, you'll need to follow these steps:</p>
<ol>
<li>Create a table in your database to store session and data (or check if your Auth Library handles this).</li>
<li>Implement functionality to insert, update, and delete sessions</li>
<li>Encrypt the session ID before storing it in the user's browser, and ensure the database and cookie stay in sync (this is optional, but recommended for optimistic auth checks in <a href="#/docs/pages/guides/authentication#optimistic-checks-with-proxy-optional">Proxy</a>).</li>
</ol>
<p><strong>Creating a Session on the Server</strong>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/create-session.ts"'><code>import db from '../../lib/db'
import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const user = req.body
    const sessionId = generateSessionId()
    await db.insertSession({
      sessionId,
      userId: user.id,
      createdAt: new Date(),
    })

    res.status(200).json({ sessionId })
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' })
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/create-session.js"'><code>import db from '../../lib/db'

export default async function handler(req, res) {
  try {
    const user = req.body
    const sessionId = generateSessionId()
    await db.insertSession({
      sessionId,
      userId: user.id,
      createdAt: new Date(),
    })

    res.status(200).json({ sessionId })
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' })
  }
}</code></pre>
<h2 id="authorization">Authorization</h2>
<p>Once a user is authenticated and a session is created, you can implement authorization to control what the user can access and do within your application.</p>
<p>There are two main types of authorization checks:</p>
<ol>
<li><strong>Optimistic</strong>: Checks if the user is authorized to access a route or perform an action using the session data stored in the cookie. These checks are useful for quick operations, such as showing/hiding UI elements or redirecting users based on permissions or roles.</li>
<li><strong>Secure</strong>: Checks if the user is authorized to access a route or perform an action using the session data stored in the database. These checks are more secure and are used for operations that require access to sensitive data or actions.</li>
</ol>
<p>For both cases, we recommend:</p>
<ul>
<li>Creating a <a href="#/docs/pages/guides/authentication#creating-a-data-access-layer-dal">Data Access Layer</a> to centralize your authorization logic</li>
<li>Using <a href="#/docs/app/guides/authentication#using-data-transfer-objects-dto">Data Transfer Objects (DTO)</a> to only return the necessary data</li>
<li>Optionally use <a href="#/docs/pages/guides/authentication#optimistic-checks-with-proxy-optional">Proxy</a> to perform optimistic checks.</li>
</ul>
<h3 id="optimistic-checks-with-proxy-optional">Optimistic checks with Proxy (Optional)</h3>
<p>There are some cases where you may want to use <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a> and redirect users based on permissions:</p>
<ul>
<li>To perform optimistic checks. Since Proxy runs on every route, it's a good way to centralize redirect logic and pre-filter unauthorized users.</li>
<li>To protect static routes that share data between users (e.g. content behind a paywall).</li>
</ul>
<p>However, since Proxy runs on every route, including <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">prefetched</a> routes, it's important to only read the session from the cookie (optimistic checks), and avoid database checks to prevent performance issues.</p>
<p>For example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="proxy.ts"'><code>import { NextRequest, NextResponse } from 'next/server'
import { decrypt } from '@/app/lib/session'
import { cookies } from 'next/headers'

// 1. Specify protected and public routes
const protectedRoutes = ['/dashboard']
const publicRoutes = ['/login', '/signup', '/']

export default async function proxy(req: NextRequest) {
  // 2. Check if the current route is protected or public
  const path = req.nextUrl.pathname
  const isProtectedRoute = protectedRoutes.includes(path)
  const isPublicRoute = publicRoutes.includes(path)

  // 3. Decrypt the session from the cookie
  const cookie = (await cookies()).get('session')?.value
  const session = await decrypt(cookie)

  // 4. Redirect to /login if the user is not authenticated
  if (isProtectedRoute &amp;&amp; !session?.userId) {
    return NextResponse.redirect(new URL('/login', req.nextUrl))
  }

  // 5. Redirect to /dashboard if the user is authenticated
  if (
    isPublicRoute &amp;&amp;
    session?.userId &amp;&amp;
    !req.nextUrl.pathname.startsWith('/dashboard')
  ) {
    return NextResponse.redirect(new URL('/dashboard', req.nextUrl))
  }

  return NextResponse.next()
}

// Routes Proxy should not run on
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\\\.png$).*)'],
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="proxy.js"'><code>import { NextResponse } from 'next/server'
import { decrypt } from '@/app/lib/session'
import { cookies } from 'next/headers'

// 1. Specify protected and public routes
const protectedRoutes = ['/dashboard']
const publicRoutes = ['/login', '/signup', '/']

export default async function proxy(req) {
  // 2. Check if the current route is protected or public
  const path = req.nextUrl.pathname
  const isProtectedRoute = protectedRoutes.includes(path)
  const isPublicRoute = publicRoutes.includes(path)

  // 3. Decrypt the session from the cookie
  const cookie = (await cookies()).get('session')?.value
  const session = await decrypt(cookie)

  // 5. Redirect to /login if the user is not authenticated
  if (isProtectedRoute &amp;&amp; !session?.userId) {
    return NextResponse.redirect(new URL('/login', req.nextUrl))
  }

  // 6. Redirect to /dashboard if the user is authenticated
  if (
    isPublicRoute &amp;&amp;
    session?.userId &amp;&amp;
    !req.nextUrl.pathname.startsWith('/dashboard')
  ) {
    return NextResponse.redirect(new URL('/dashboard', req.nextUrl))
  }

  return NextResponse.next()
}

// Routes Proxy should not run on
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\\\.png$).*)'],
}</code></pre>
<p>While Proxy can be useful for initial checks, it should not be your only line of defense in protecting your data. The majority of security checks should be performed as close as possible to your data source, see <a href="#/docs/pages/guides/authentication#creating-a-data-access-layer-dal">Data Access Layer</a> for more information.</p>
<blockquote>
<p><strong>Tips:</strong></p>
<ul>
<li>In Proxy, you can also read cookies using <code>req.cookies.get('session')?.value</code>.</li>
<li>Proxy uses the Node.js runtime, check if your Auth library and session management library are compatible.</li>
<li>You can use the <code>matcher</code> property in the Proxy to specify which routes Proxy should run on. Although, for auth, it's recommended Proxy runs on all routes.</li>
</ul>
</blockquote>
<h3 id="creating-a-data-access-layer-dal">Creating a Data Access Layer (DAL)</h3>
<h4 id="protecting-api-routes">Protecting API Routes</h4>
<p>API Routes in Next.js are essential for handling server-side logic and data management. It's crucial to secure these routes to ensure that only authorized users can access specific functionalities. This typically involves verifying the user's authentication status and their role-based permissions.</p>
<p>Here's an example of securing an API Route:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="pages/api/route.ts"'><code>import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getSession(req)

  // Check if the user is authenticated
  if (!session) {
    res.status(401).json({
      error: 'User is not authenticated',
    })
    return
  }

  // Check if the user has the 'admin' role
  if (session.user.role !== 'admin') {
    res.status(401).json({
      error: 'Unauthorized access: User does not have admin privileges.',
    })
    return
  }

  // Proceed with the route for authorized users
  // ... implementation of the API Route
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="pages/api/route.js"'><code>export default async function handler(req, res) {
  const session = await getSession(req)

  // Check if the user is authenticated
  if (!session) {
    res.status(401).json({
      error: 'User is not authenticated',
    })
    return
  }

  // Check if the user has the 'admin' role
  if (session.user.role !== 'admin') {
    res.status(401).json({
      error: 'Unauthorized access: User does not have admin privileges.',
    })
    return
  }

  // Proceed with the route for authorized users
  // ... implementation of the API Route
}</code></pre>
<p>This example demonstrates an API Route with a two-tier security check for authentication and authorization. It first checks for an active session, and then verifies if the logged-in user is an 'admin'. This approach ensures secure access, limited to authenticated and authorized users, maintaining robust security for request processing.</p>
<h2 id="resources">Resources</h2>
<p>Now that you've learned about authentication in Next.js, here are Next.js-compatible libraries and resources to help you implement secure authentication and session management:</p>
<h3 id="auth-libraries">Auth Libraries</h3>
<ul>
<li><a href="https://auth0.com/docs/quickstart/webapp/nextjs">Auth0</a></li>
<li><a href="https://www.better-auth.com/docs/integrations/next">Better Auth</a></li>
<li><a href="https://clerk.com/docs/quickstarts/nextjs">Clerk</a></li>
<li><a href="https://docs.descope.com/getting-started/nextjs">Descope</a></li>
<li><a href="https://kinde.com/docs/developer-tools/nextjs-sdk">Kinde</a></li>
<li><a href="https://docs.logto.io/quick-starts/next-app-router">Logto</a></li>
<li><a href="https://authjs.dev/getting-started/installation?framework=next.js">NextAuth.js</a></li>
<li><a href="https://www.ory.sh/docs/getting-started/integrate-auth/nextjs">Ory</a></li>
<li><a href="https://docs.stack-auth.com/getting-started/setup">Stack Auth</a></li>
<li><a href="https://supabase.com/docs/guides/getting-started/quickstarts/nextjs">Supabase</a></li>
<li><a href="https://stytch.com/docs/guides/quickstarts/nextjs">Stytch</a></li>
<li><a href="https://workos.com/docs/user-management/nextjs">WorkOS</a></li>
</ul>
<h3 id="session-management-libraries">Session Management Libraries</h3>
<ul>
<li><a href="https://github.com/vvo/iron-session">Iron Session</a></li>
<li><a href="https://github.com/panva/jose">Jose</a></li>
</ul>
<h2 id="further-reading">Further Reading</h2>
<p>To continue learning about authentication and security, check out the following resources:</p>
<ul>
<li><a href="https://nextjs.org/blog/security-nextjs-server-components-actions">How to think about security in Next.js</a></li>
<li><a href="https://vercel.com/guides/understanding-xss-attacks">Understanding XSS Attacks</a></li>
<li><a href="https://vercel.com/guides/understanding-csrf-attacks">Understanding CSRF Attacks</a></li>
<li><a href="https://thecopenhagenbook.com/">The Copenhagen Book</a></li>
</ul>
`
})
