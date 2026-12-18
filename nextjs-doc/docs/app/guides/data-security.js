registerDocument("/docs/app/guides/data-security", {
  ko: `<p><a href="https://react.dev/reference/rsc/server-components">React Server Components</a>는 성능 향상과 데이터 fetching을 단순화, 또한 데이터가 접근하는 방법, frontend 앱에서 데이터를 처리하기위한 전통적인 보안 가정의 일부를 변경하는.</p>
<p>이 가이드는 Next.js에서 데이터 보안에 대해 어떻게 생각하고 모범 사례를 구현하는 방법을 이해하는 데 도움이 될 것입니다.</p>
<h2 id="data-fetching-approaches">Data fetching 접근법</h2>
<p>다음의 데이터에 대한 흠뻑 취하는 것이 좋습니다.js, 프로젝트의 크기와 연령에 따라:</p>
<ul>
<li><a href="#/docs/app/guides/data-security#external-http-apis">HTTP APIs</a>: 기존의 대형 응용 및 조직에 대한.</li>
<li>데이터 액세스 레이어: 새로운 프로젝트에 대한. <a href="#/docs/app/guides/data-security#data-access-layer">↗ Data Access Layer</a></li>
<li><a href="#/docs/app/guides/data-security#component-level-data-access">Component-Level Data Access</a>: 프로토타입과 학습을 위한</li>
</ul>
<p>우리는 하나의 데이터 fetching 접근을 선택하고 혼합을 피하는 것을 권장합니다. 이것은 코드베이스 및 보안 감사관에서 일하는 개발자 모두에게 명확합니다.</p>
<h3 id="external-http-apis">외부 HTTP API</h3>
<p>기존 프로젝트에서 Server Components를 채택할 때 Zero Trust 모델을 따르십시오. 클라이언트 컴포넌트에 있을 것 처럼 <a href="#/docs/app/api-reference/functions/fetch">fetch</a>을 사용하여 서버 컴포넌트에서 REST 또는 GraphQL과 같은 기존 API 엔드포인트를 호출할 수 있습니다.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const token = cookieStore.get('AUTH_TOKEN')?.value

  const res = await fetch('https://api.example.com/profile', {
    headers: {
      Cookie: \`AUTH_TOKEN=\${token}\`,
      // Other headers
    },
  })

  // ....
}</code></pre>
<p>이 접근은 잘 작동한다 :</p>
<ul>
<li>당신은 이미 장소에 보안 관행이 있습니다.</li>
<li>별도의 백엔드 팀은 다른 언어를 사용하거나 독립적으로 API를 관리합니다.</li>
</ul>
<h3 id="data-access-layer">Data Access Layer</h3>
<p>새로운 프로젝트를 위해, 우리는 전용 데이터 액세스 레이어 (DAL)를 만들기를 권장합니다. 이것은 데이터가 흠뻑 빠질 때 어떻게 제어하는 내부 라이브러리이며, 렌더링 컨텍스트로 전달되는 것입니다.</p>
<p>데이터 액세스 레이어는:</p>
<ul>
<li>서버에서만 실행합니다.</li>
<li>인증 확인을 수행하십시오.</li>
<li>안전한, 최소 데이터 전송 개체 (DTOs)를 반환합니다.</li>
</ul>
<p>이 접근은 모든 데이터 액세스 논리를 중심으로 일관된 데이터 액세스 권한을 시행하고 권한 버그의 위험을 줄일 수 있도록 쉽게 만듭니다. 또한 요청의 다른 부분에서 in-memory 캐시를 공유하는 이점을 얻을 수 있습니다.</p>
<pre data-lang='ts title="data/auth.ts"'><code>import { cache } from 'react'
import { cookies } from 'next/headers'

// Cached helper methods makes it easy to get the same value in many places
// without manually passing it around. This discourages passing it from Server
// Component to Server Component which minimizes risk of passing it to a Client
// Component.
export const getCurrentUser = cache(async () =&gt; {
  const cookieStore = await cookies()
  const token = cookieStore.get('AUTH_TOKEN')
  const decodedToken = await decryptAndValidate(token)
  // Don't include secret tokens or private information as public fields.
  // Use classes to avoid accidentally passing the whole object to the client.
  return new User(decodedToken.id)
})</code></pre>
<pre data-lang='tsx title="data/user-dto.tsx"'><code>import 'server-only'
import { getCurrentUser } from './auth'

function canSeeUsername(viewer: User) {
  // Public info for now, but can change
  return true
}

function canSeePhoneNumber(viewer: User, team: string) {
  // Privacy rules
  return viewer.isAdmin || team === viewer.team
}

export async function getProfileDTO(slug: string) {
  // Don't pass values, read back cached values, also solves context and easier to make it lazy

  // use a database API that supports safe templating of queries
  const [rows] = await sql\`SELECT * FROM user WHERE slug = \${slug}\`
  const userData = rows[0]

  const currentUser = await getCurrentUser()

  // only return the data relevant for this query and not everything
  // &lt;https://www.w3.org/2001/tag/doc/APIMinimization&gt;
  return {
    username: canSeeUsername(currentUser) ? userData.username : null,
    phonenumber: canSeePhoneNumber(currentUser, userData.team)
      ? userData.phonenumber
      : null,
  }
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>import { getProfileDTO } from '../../data/user-dto'

export default async function Page({ params }) {
  const { slug } = await params
  // This page can now safely pass around this profile knowing
  // that it shouldn't contain anything sensitive.
  const profile = await getProfileDTO(slug)
  ...
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>비밀 키는 환경 변수에 저장되어야하지만 데이터 액세스 레이어는 <code>process.env</code>에 액세스해야 합니다. 이것은 애플리케이션의 다른 부분에 노출 된 비밀을 유지합니다.</p>
</blockquote>
<h3 id="component-level-data-access">컴포넌트 수준 데이터 액세스</h3>
<p>빠른 프로토 타입과 이행을 위해 데이터베이스 쿼리는 Server Components에서 직접 배치 할 수 있습니다.</p>
<p>이 접근법은, 그러나, 실수로 클라이언트에게 개인 데이터를 노출하기 쉬운, 예를 들면:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Profile from './components/profile.tsx'

export default async function Page({ params }) {
  const { slug } = await params
  const [rows] = await sql\`SELECT * FROM user WHERE slug = \${slug}\`
  const userData = rows[0]
  // EXPOSED: This exposes all the fields in userData to the client because
  // we are passing the data from the Server Component to the Client.
  return &lt;Profile user={userData} /&gt;
}</code></pre>
<pre data-lang='tsx title="app/ui/profile.tsx"'><code>'use client'

// BAD: This is a bad props interface because it accepts way more data than the
// Client Component needs and it encourages server components to pass all that
// data down. A better solution would be to accept a limited object with just
// the fields necessary for rendering the profile.
export default async function Profile({ user }: { user: User }) {
  return (
    &lt;div&gt;
      &lt;h1&gt;{user.name}&lt;/h1&gt;
      ...
    &lt;/div&gt;
  )
}</code></pre>
<p>클라이언트 컴포넌트에 전달하기 전에 데이터를 위생해야 합니다.</p>
<pre data-lang='ts title="data/user.ts"'><code>import { sql } from './db'

export async function getUser(slug: string) {
  const [rows] = await sql\`SELECT * FROM user WHERE slug = \${slug}\`
  const user = rows[0]

  // Return only the public fields
  return {
    name: user.name,
  }
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>import { getUser } from '../data/user'
import Profile from './ui/profile'

export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  const publicProfile = await getUser(slug)
  return &lt;Profile user={publicProfile} /&gt;
}</code></pre>
<h2 id="reading-data">읽기 데이터</h2>
<h3 id="passing-data-from-server-to-client">서버에서 클라이언트로 데이터 전달</h3>
<p>초기 부하에서 Server 및 Client Components 모두는 HTML을 생성하기 위해 서버에서 실행됩니다. 그러나 고립된 단위 체계에서 실행합니다. Server Components는 클라이언트 컴포넌트가 할 수 없는 동안 개인 데이터 및 API에 액세스할 수 있다는 것을 보장합니다.</p>
<p>Server 컴포넌트</p>
<ul>
<li>서버에서만 실행합니다.</li>
<li>안전한 접근 환경변수, 비밀, 데이터베이스 및 내부 API를 사용할 수 있습니다.</li>
</ul>
<p>Client Components</p>
<ul>
<li>서버에서 미리 렌더링하는 동안 실행하지만 브라우저에서 실행되는 코드와 같은 보안 가정을 따라야 합니다.</li>
<li>권한이 있는 데이터 또는 서버 전용 모듈에 액세스하지 마십시오.</li>
</ul>
<p>이 앱은 기본적으로 안전하지만 데이터가 어떻게 인지 또는 컴포넌트로 전달되는지 통해 사고로 개인 데이터를 노출 할 수 있습니다.</p>
<h3 id="tainting">Tainting</h3>
<p>클라이언트에 개인 데이터의 사고 노출을 방지하려면 React Taint API를 사용할 수 있습니다.</p>
<ul>
<li><a href="https://react.dev/reference/react/experimental_taintObjectReference">experimental_taintObjectReference</a> 데이터 객체.</li>
<li>특정 값에 대한 <a href="https://react.dev/reference/react/experimental_taintUniqueValue">experimental_taintUniqueValue</a>.</li>
</ul>
<p><code>next.config.js</code>의 <a href="#/docs/app/api-reference/config/next-config-js/taint">experimental.taint</a> 옵션으로 Next.js 앱에서 사용 가능:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    taint: true,
  },
}</code></pre>
<p>이 클라이언트에게 전달되는 tainted object 또는 value를 방지합니다. 그러나, 그것은 보호의 추가 층입니다, 당신은 여전히 필터를 제거하고 React의 렌더링 컨텍스트를 전달하기 전에 <a href="#/docs/app/guides/data-security#data-access-layer">DAL</a>에 데이터를 위생해야 합니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>기본적으로 환경 변수는 Server에서만 사용할 수 있습니다. Next.js는 <code>NEXT_PUBLIC_</code>과 클라이언트에 대한 모든 환경 변수를 접목합니다. 자세히 알아보기. <a href="#/docs/app/guides/environment-variables">↗ 더 알아보기</a></li>
<li>Functions and class는 기본적으로 Client Components에 전달되어 이미 차단됩니다.</li>
</ul>
</blockquote>
<h3 id="preventing-client-side-execution-of-server-only-code">서버 전용 코드의 클라이언트 측 실행 방지</h3>
<p>클라이언트에서 실행되는 <a href="https://www.npmjs.com/package/server-only">server-only</a> 코드를 방지하려면 <code>server-only</code> 패키지로 모듈을 표시할 수 있습니다.</p>
<pre data-lang='ts title="lib/data.ts"'><code>import 'server-only'

//...</code></pre>
<p>이 서버의 독점 코드 또는 내부 비즈니스 로직은 클라이언트 환경에서 모듈이 가져올 경우 빌드 오류를 발생시켜 서버에서 유지한다.</p>
<p>Next.js는 <code>server-only</code>을 내부로 처리합니다. NPM의 이러한 패키지의 내용은 사용하지 않습니다. 그러나 린팅 규칙 플래그의 비정상적인 의존성이 있다면 문제를 피하기 위해 설치할 수 있습니다.</p>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install server-only</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add server-only</code></pre>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add server-only</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add server-only</code></pre>
<p>예방 환경 중독 섹션에서 <code>server-only</code>에 대해 더 읽어보십시오. <a href="#/docs/app/getting-started/server-and-client-components#preventing-environment-poisoning">↗ preventing environment poisoning</a></p>
<h2 id="mutating-data">데이터 변경</h2>
<p>Next.js는 <a href="https://react.dev/reference/rsc/server-functions">Server Actions</a>와 mutations를 처리합니다.</p>
<h3 id="built-in-server-actions-security-features">내장 서버 Actions 보안 기능</h3>
<p>기본적으로 Server Action이 생성되고 내보내기되면 Application의 UI를 통해 직접 POST 요청을 통해 도달 할 수 있습니다. 이것은 서버 동작이나 유틸리티 함수가 코드를 다른 곳에서 가져올 수 없는 경우에도 외부라고 할 수 있습니다.</p>
<p>보안을 개선하려면 다음의 내장 기능이 있습니다.</p>
<ul>
<li>Secure action IDs: Next.js는 암호화된 비-deterministic ID를 생성하여 클라이언트를 참조하고 Server Action을 호출합니다. 이 ID는 향상된 보안을 위해 빌드 사이에 주기적으로 재 계산됩니다.</li>
<li>Dead code elimination: 사용되지 않은 서버 동작(ID에 의해 설정)은 클라이언트 번들에서 공개 액세스 방지를 위해 제거됩니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>ID는 컴파일 중에 생성되며 최대 14일 동안 캐시됩니다. 새로운 빌드가 시작되거나 빌드 캐시가 유효하지 않을 때 재생됩니다. 이 보안 개선은 인증 레이어가 누락된 경우의 위험이 감소합니다. 하지만, 직접 POST 요청을 통해 액세스할 수 있는 Server Action을 처리해야 하며 인증 및 인증 확인을 각 하나 안에 확인할 수 있습니다.</p>
</blockquote>
<pre data-lang="jsx"><code>// app/actions.js
'use server'

// If this action **is** used in our application, Next.js
// will create a secure ID to allow the client to reference
// and call the Server Action.
export async function updateUserAction(formData) {}

// If this action **is not** used in our application, Next.js
// will automatically remove this code during \`next build\`
// and will not create a public endpoint.
export async function deleteUserAction(formData) {}</code></pre>
<h3 id="validating-client-input">인증된 고객 입력</h3>
<p>클라이언트에서 항상 입력을 유효하게 되어야 합니다. 예를 들어, 양식 데이터, URL 매개 변수, 헤더 및 searchParams:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>// BAD: Trusting searchParams directly
export default async function Page({ searchParams }) {
  const isAdmin = (await searchParams).isAdmin
  if (isAdmin === 'true') {
    // Vulnerable: relies on untrusted client data
    return &lt;AdminPanel /&gt;
  }
}

// GOOD: Re-verify every time
import { cookies } from 'next/headers'
import { verifyAdmin } from './auth'

export default async function Page() {
  const cookieStore = await cookies()
  const token = cookieStore.get('AUTH_TOKEN')
  const isAdmin = await verifyAdmin(token)

  if (isAdmin) {
    return &lt;AdminPanel /&gt;
  }
}</code></pre>
<h3 id="authentication-and-authorization">인증 및 승인</h3>
<p>페이지 수준 인증 체크는 서버 동작에 정의되지 않습니다. 항상 동작 내부에 다시 확인:</p>
<pre data-lang='tsx highlight={13,14,15,16} title="app/admin/page.tsx"'><code>import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function AdminPage() {
  const session = await auth()
  if (!session?.user?.isAdmin) {
    redirect('/login')
  }

  return (
    &lt;form
      action={async () =&gt; {
        'use server'
        const session = await auth()
        if (!session?.user?.isAdmin) {
          throw new Error('Unauthorized')
        }
        await db.record.deleteMany()
      }}
    &gt;
      &lt;button&gt;Delete Records&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>강조된 <code>auth()</code> 함수는 동작 중 중요함입니다. UI가 렌더링되는 라인 6 컨트롤에 대한 페이지 레벨 리디렉션은 별도의 입력점이며, 자체의 콜러를 확인해야 합니다.</p>
<p>인증 (사용자가 로그인 되었습니까?)를 넘어, 허가를 확인하는 것을 기억하십시오 (이 사용자는이 특정 리소스에 행동 할 권한을 가지고 있습니까?). 이것은 <a href="https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html">Insecure Direct Object Reference (IDOR)</a> 취약점을 방지합니다.</p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

export async function deletePost(postId: string) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const post = await db.post.findUnique({ where: { id: postId } })

  // Check that the user owns this resource
  if (post.authorId !== session.user.id) {
    throw new Error('Forbidden')
  }

  await db.post.delete({ where: { id: postId } })
}</code></pre>
<p>Next.js에서 <a href="#/docs/app/guides/authentication">인증</a>에 대해 자세히 알아보세요.</p>
<h3 id="using-a-data-access-layer-for-mutations">데이터 액세스 레이어를 사용하여 mutations</h3>
<p>데이터 읽기 데이터에 대한 데이터 액세스 레이어를 권장하므로, mutations에 동일한 패턴을 적용 할 수 있습니다. 이 인증, 권한 부여 및 데이터베이스 로직을 전용 서버 전용 모듈에 유지하고, <code>"use server"</code> 동작은 얇은 유지. <a href="#/docs/app/guides/data-security#data-access-layer">↗ Data Access Layer</a></p>
<pre data-lang='ts title="data/posts.ts"'><code>import 'server-only'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

export async function deletePost(postId: string) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const post = await db.post.findUnique({ where: { id: postId } })

  if (post.authorId !== session.user.id) {
    throw new Error('Forbidden')
  }

  await db.post.delete({ where: { id: postId } })
}</code></pre>
<p><code>"use server"</code> 동작은 DAL에 위임합니다.</p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { deletePost } from '@/data/posts'
import { revalidatePath } from 'next/cache'

export async function deletePostAction(postId: string) {
  await deletePost(postId) // Auth + authz happen inside the DAL
  revalidatePath('/posts')
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Data Access Layer와 <code>"use server"</code>파일을 모두에서 <code>import 'server-only'</code>를 사용할 수 있습니다. 동작이 Client Component로 가져올 때 모두 (예를 들어 <code>useActionState</code>에 전달하기), <code>"use server"</code> 모듈이 서버 전용 웹팩 레이어로 해결되기 때문에 작동합니다.</p>
</blockquote>
<h3 id="controlling-return-values">제어 반환 값</h3>
<p>Server Action Return 값은 serialized이며 클라이언트에게 보내집니다. UI가 필요하면 raw 데이터베이스 레코드가 아닙니다.</p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

// BAD: Returns the full database record, which may include
// internal fields the client should not see.
export async function updateUser(data: FormData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  return db.user.update({
    where: { id: session.user.id },
    data: { name: data.get('name') as string },
  })
}

// GOOD: Returns only what the client needs.
export async function updateUserSafe(data: FormData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  await db.user.update({
    where: { id: session.user.id },
    data: { name: data.get('name') as string },
  })
  return { success: true }
}</code></pre>
<h3 id="rate-limiting">제한 비율</h3>
<p>비싼 작업 (메일을 끝내는, 데이터베이스에 쓰기), 학대를 방지하기 위해 <a href="#/docs/app/guides/backend-for-frontend#rate-limiting">제한 비율</a>을 추가 고려. Frontend 가이드에 대한 백엔드의 비율 제한 예제를 참조하십시오.</p>
<h3 id="closures-and-encryption">폐쇄 및 암호화</h3>
<p>컴포넌트 내부의 Server Action을 정의하면 동작이 외부 함수의 범위에 접근할 수 있는 마감을 생성합니다. 예를 들어 <code>publish</code> 동작은 <code>publishVersion</code> 변수에 접근할 수 있습니다. <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures">↗ closure</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page() {
  const publishVersion = await getLatestVersion();

  async function publish() {
    "use server";
    if (publishVersion !== await getLatestVersion()) {
      throw new Error('The version has changed since pressing publish');
    }
    ...
  }

  return (
    &lt;form&gt;
      &lt;button formAction={publish}&gt;Publish&lt;/button&gt;
    &lt;/form&gt;
  );
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default async function Page() {
  const publishVersion = await getLatestVersion();

  async function publish() {
    "use server";
    if (publishVersion !== await getLatestVersion()) {
      throw new Error('The version has changed since pressing publish');
    }
    ...
  }

  return (
    &lt;form&gt;
      &lt;button formAction={publish}&gt;Publish&lt;/button&gt;
    &lt;/form&gt;
  );
}</code></pre>
<p>폐쇄는 당신이 작업이 잘못되었을 때 나중에 사용할 수 있도록 렌더링의 시간에 데이터 (예 : <code>publishVersion</code>)의 스냅 샷을 캡처 할 필요가있을 때 유용합니다.</p>
<p>그러나,이 작업을 위해, 캡처 된 변수는 클라이언트로 전송되고 서버로 다시 작업이 잘못되었을 때. 클라이언트에 노출되는 민감한 데이터를 방지하려면 Next.js는 닫히는 과태 변수를 자동으로 암호화합니다. 새로운 개인 키는 다음에.js 애플리케이션이 내장되어 있는 각 작업에 대해 생성됩니다. 이것은 행동은 특정 빌드에만 부각 할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>암호화에 의존하지 않고 클라이언트에 노출되는 민감한 값을 방지하기 위해 혼자 암호화를 재빨리 추천하지 않습니다.</p>
</blockquote>
<h3 id="overwriting-encryption-keys-advanced">암호화 키(advanced)를 겹쳐서</h3>
<p>여러 서버에서 Next.js 애플리케이션을 자체 호스팅할 때 각 서버 인스턴스는 다른 암호화 키로 끝나고 잠재적 인 일관성을 선도할 수 있습니다.</p>
<p>이 작업을 시작하려면 <code>process.env.NEXT_SERVER_ACTIONS_ENCRYPTION_KEY</code> 환경 변수를 사용하여 암호화 키를 덮을 수 있습니다. 이 변수를 지정하면 암호화 키가 빌드에 지속되고 모든 서버 인스턴스는 동일한 키를 사용합니다.</p>
<p>키는 유효 AES 키 크기 (16, 24, 32 바이트)와 일치한 길이가 일치한 base64 인코딩된 값이어야 합니다. Next.js는 32 바이트 키가 기본적으로 생성됩니다. 플랫폼의 암호화 도구를 사용하여 호환되는 키를 생성 할 수 있습니다. 예를 들어:</p>
<pre data-lang="bash"><code>openssl rand -base64 32</code></pre>
<p>이 고급 사용 케이스는 여러 배포에 걸쳐 일관된 암호화 행동이 애플리케이션에 중요한 것입니다. 키 교체 및 서명과 같은 표준 보안 관행을 따르십시오. Self-Hosting 가이드를 참조하십시오. <a href="#/docs/app/guides/self-hosting#server-functions-encryption-key">↗ Self-Hosting guide</a></p>
<h3 id="allowed-origins-advanced">허용 된 기원 (advanced)</h3>
<p>Server Actions가 <code>&lt;form&gt;</code> 요소에 부합할 수 있기 때문에 CSRF 공격까지 이들을 엽니다. <a href="https://developer.mozilla.org/en-US/docs/Glossary/CSRF">↗ CSRF attacks</a></p>
<p>씬 뒤에, 서버 액션은 <code>POST</code> 방법을 사용, 그리고이 HTTP 방법은 그들을 호출 할 수 있습니다. 이 현대 브라우저에서 가장 CSRF 취약점을 방지, 특히 SameSite 쿠키 기본. <a href="https://web.dev/articles/samesite-cookies-explained">↗ SameSite cookies</a></p>
<p>추가 보호로, Next.js의 Server Actions는 Host 헤더(또는 <code>X-Forwarded-Host</code>)에 Origin 헤더를 비교합니다. 이 일치하지 않는 경우, 요청은 낙관 될 것입니다. 다른 말에서 Server Actions는 호스트 페이지와 동일한 호스트에 호출 할 수 있습니다. <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Origin">↗ Origin header</a> <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Host">↗ Host header</a></p>
<p>역 프록시 또는 다중 계층화된 백엔드 아키텍처를 사용하는 대형 애플리케이션(서버 API가 생산 도메인과 다릅니다)을 위해 <a href="#/docs/app/api-reference/config/next-config-js/serverActions">experimental.serverActions.allowedOrigins</a> 옵션을 사용하여 추가 신뢰할 수 있는 호스트를 지정하는 것이 좋습니다. 옵션은 문자열의 배열을 허용합니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
module.exports = {
  experimental: {
    serverActions: {
      allowedOrigins: ['my-proxy.com', '*.my-proxy.com'],
    },
  },
}</code></pre>
<p>Security 및 Server Actions에 대해 자세히 알아보세요. <a href="https://nextjs.org/blog/security-nextjs-server-components-actions">↗ Security and Server Actions</a></p>
<h3 id="avoiding-side-effects-during-rendering">렌더링 중 부작용을 피</h3>
<p>Mutations (예: 사용자를 로그아웃, 데이터베이스 업데이트, 잘못된 캐시)는 서버 또는 클라이언트 컴포넌트 중 하나에서 부작용이 없으면 안됩니다. Next.js는 명시적으로 쿠키를 설정하거나 렌더링 방법 내에서 캐시 유효성을 트리거하여 의도한 부작용을 피합니다.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>// BAD: Triggering a mutation during rendering
export default async function Page({ searchParams }) {
  if ((await searchParams).logout) {
    const cookieStore = await cookies()
    cookieStore.delete('AUTH_TOKEN')
  }

  return &lt;UserProfile /&gt;
}</code></pre>
<p>대신, mutations를 처리하기 위해 Server Action을 사용한다.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>// GOOD: Using Server Actions to handle mutations
import { logout } from './actions'

export default function Page() {
  return (
    &lt;&gt;
      &lt;UserProfile /&gt;
      &lt;form action={logout}&gt;
        &lt;button type="submit"&gt;Logout&lt;/button&gt;
      &lt;/form&gt;
    &lt;/&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Next.js는 <code>POST</code> 요청을 사용하여 mutations를 처리합니다. 이 는 Cross-Site Request Forgery (CSRF) 위험을 줄이기 위해 GET 요청에서 사고 부작용을 방지합니다.</p>
</blockquote>
<h2 id="auditing">감사</h2>
<p>Next.js 프로젝트의 감사를 수행하면 다음과 같은 것을 추천합니다.</p>
<ul>
<li>Data Access Layer: 고립된 Data Access Layer에 대한 설치된 연습이 있습니까? 데이터베이스 패키지 및 환경 변수가 Data Access Layer 밖에 가져올 수 없다는 것을 검증하십시오.</li>
<li><code>"use client"</code> 파일: 컴포넌트는 개인 데이터를 기대? 유형 서명은 지나치게 넓은?</li>
<li><code>"use server"</code> 파일: 행동의 유효성분은 행동이나 Data Access Layer 내부에서 유효성분이 있습니까? 사용자는 동작 내부에 재 승인합니까? 자원의 활동 확인 소유권 (authorization, 인증되지 않음)? 클라이언트가 필요로 하는 것만에 반환 값? <code>server-only</code> Data Access Layer에 위임된 데이터베이스 액세스는?</li>
<li>부류를 가진 <code>/[param]/.</code> 폴더는 사용자 입력입니다. 유효한 params는?</li>
<li><code>proxy.ts</code> 및 <code>route.ts</code> : 많은 전력을 가지고 있습니다. 전통적인 기술을 사용하여 이러한 시간을 절약하십시오. 정기적으로 침투 테스트 또는 취약 검사를 수행하거나 팀의 소프트웨어 개발 수명주기와 일치하십시오.</li>
</ul>
<h2 id="next-steps">다음 단계</h2>
<p>이 가이드에서 언급 한 주제에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/guides/authentication">인증</a>: Next.js 애플리케이션에서 인증을 구현하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/guides/content-security-policy">Content Security Policy</a>: Next.js 애플리케이션에 대한 Content Security Policy (CSP)를 설정하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/guides/forms">양식</a>: React Server Actions를 사용하여 Next.js에서 양식을 만드는 방법을 알아보세요.</li>
<li><a href="#/docs/app/guides/server-actions">Server Actions</a>: Server Actions는 단일 왕복 응답 모델, 순차적 인 파견, 보안 및 캐싱 통합을 포함하여 Next.js에서 어떻게 작동합니까?</li>
</ul>
`,
  en: `<p><a href="https://react.dev/reference/rsc/server-components">React Server Components</a> improve performance and simplify data fetching, but also shift where and how data is accessed, changing some of the traditional security assumptions for handling data in frontend apps.</p>
<p>This guide will help you understand how to think about data security in Next.js and how to implement best practices.</p>
<h2 id="data-fetching-approaches">Data fetching approaches</h2>
<p>There are three main approaches we recommend for fetching data in Next.js, depending on the size and age of your project:</p>
<ul>
<li><a href="#/docs/app/guides/data-security#external-http-apis">HTTP APIs</a>: for existing large applications and organizations.</li>
<li><a href="#/docs/app/guides/data-security#data-access-layer">Data Access Layer</a>: for new projects.</li>
<li><a href="#/docs/app/guides/data-security#component-level-data-access">Component-Level Data Access</a>: for prototypes and learning.</li>
</ul>
<p>We recommend choosing one data fetching approach and avoiding mixing them. This makes it clear for both developers working in your code base and security auditors what to expect.</p>
<h3 id="external-http-apis">External HTTP APIs</h3>
<p>You should follow a <strong>Zero Trust</strong> model when adopting Server Components in an existing project. You can continue calling your existing API endpoints such as REST or GraphQL from Server Components using <a href="#/docs/app/api-reference/functions/fetch"><code>fetch</code></a>, just as you would in Client Components.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const token = cookieStore.get('AUTH_TOKEN')?.value

  const res = await fetch('https://api.example.com/profile', {
    headers: {
      Cookie: \`AUTH_TOKEN=\${token}\`,
      // Other headers
    },
  })

  // ....
}</code></pre>
<p>This approach works well when:</p>
<ul>
<li>You already have security practices in place.</li>
<li>Separate backend teams use other languages or manage APIs independently.</li>
</ul>
<h3 id="data-access-layer">Data Access Layer</h3>
<p>For new projects, we recommend creating a dedicated <strong>Data Access Layer (DAL)</strong>. This is an internal library that controls how and when data is fetched, and what gets passed to your render context.</p>
<p>A Data Access Layer should:</p>
<ul>
<li>Only run on the server.</li>
<li>Perform authorization checks.</li>
<li>Return safe, minimal <strong>Data Transfer Objects (DTOs)</strong>.</li>
</ul>
<p>This approach centralizes all data access logic, making it easier to enforce consistent data access and reduces the risk of authorization bugs. You also get the benefit of sharing an in-memory cache across different parts of a request.</p>
<pre data-lang='ts title="data/auth.ts"'><code>import { cache } from 'react'
import { cookies } from 'next/headers'

// Cached helper methods makes it easy to get the same value in many places
// without manually passing it around. This discourages passing it from Server
// Component to Server Component which minimizes risk of passing it to a Client
// Component.
export const getCurrentUser = cache(async () =&gt; {
  const cookieStore = await cookies()
  const token = cookieStore.get('AUTH_TOKEN')
  const decodedToken = await decryptAndValidate(token)
  // Don't include secret tokens or private information as public fields.
  // Use classes to avoid accidentally passing the whole object to the client.
  return new User(decodedToken.id)
})</code></pre>
<pre data-lang='tsx title="data/user-dto.tsx"'><code>import 'server-only'
import { getCurrentUser } from './auth'

function canSeeUsername(viewer: User) {
  // Public info for now, but can change
  return true
}

function canSeePhoneNumber(viewer: User, team: string) {
  // Privacy rules
  return viewer.isAdmin || team === viewer.team
}

export async function getProfileDTO(slug: string) {
  // Don't pass values, read back cached values, also solves context and easier to make it lazy

  // use a database API that supports safe templating of queries
  const [rows] = await sql\`SELECT * FROM user WHERE slug = \${slug}\`
  const userData = rows[0]

  const currentUser = await getCurrentUser()

  // only return the data relevant for this query and not everything
  // &lt;https://www.w3.org/2001/tag/doc/APIMinimization&gt;
  return {
    username: canSeeUsername(currentUser) ? userData.username : null,
    phonenumber: canSeePhoneNumber(currentUser, userData.team)
      ? userData.phonenumber
      : null,
  }
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>import { getProfileDTO } from '../../data/user-dto'

export default async function Page({ params }) {
  const { slug } = await params
  // This page can now safely pass around this profile knowing
  // that it shouldn't contain anything sensitive.
  const profile = await getProfileDTO(slug)
  ...
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Secret keys should be stored in environment variables, but only the Data Access Layer should access <code>process.env</code>. This keeps secrets from being exposed to other parts of the application.</p>
</blockquote>
<h3 id="component-level-data-access">Component-level data access</h3>
<p>For quick prototypes and iteration, database queries can be placed directly in Server Components.</p>
<p>This approach, however, makes it easier to accidentally expose private data to the client, for example:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Profile from './components/profile.tsx'

export default async function Page({ params }) {
  const { slug } = await params
  const [rows] = await sql\`SELECT * FROM user WHERE slug = \${slug}\`
  const userData = rows[0]
  // EXPOSED: This exposes all the fields in userData to the client because
  // we are passing the data from the Server Component to the Client.
  return &lt;Profile user={userData} /&gt;
}</code></pre>
<pre data-lang='tsx title="app/ui/profile.tsx"'><code>'use client'

// BAD: This is a bad props interface because it accepts way more data than the
// Client Component needs and it encourages server components to pass all that
// data down. A better solution would be to accept a limited object with just
// the fields necessary for rendering the profile.
export default async function Profile({ user }: { user: User }) {
  return (
    &lt;div&gt;
      &lt;h1&gt;{user.name}&lt;/h1&gt;
      ...
    &lt;/div&gt;
  )
}</code></pre>
<p>You should sanitize the data before passing it to the Client Component:</p>
<pre data-lang='ts title="data/user.ts"'><code>import { sql } from './db'

export async function getUser(slug: string) {
  const [rows] = await sql\`SELECT * FROM user WHERE slug = \${slug}\`
  const user = rows[0]

  // Return only the public fields
  return {
    name: user.name,
  }
}</code></pre>
<pre data-lang='tsx title="app/page.tsx"'><code>import { getUser } from '../data/user'
import Profile from './ui/profile'

export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  const publicProfile = await getUser(slug)
  return &lt;Profile user={publicProfile} /&gt;
}</code></pre>
<h2 id="reading-data">Reading data</h2>
<h3 id="passing-data-from-server-to-client">Passing data from server to client</h3>
<p>On the initial load, both Server and Client Components run on the server to generate HTML. However, they execute in isolated module systems. This ensures that Server Components can access private data and APIs, while Client Components cannot.</p>
<p><strong>Server Components:</strong></p>
<ul>
<li>Run only on the server.</li>
<li>Can safely access environment variables, secrets, databases, and internal APIs.</li>
</ul>
<p><strong>Client Components:</strong></p>
<ul>
<li>Run on the server during prerendering, but must follow the same security assumptions as code running in the browser.</li>
<li>Must not access privileged data or server-only modules.</li>
</ul>
<p>This ensures the app is secure by default, but it's possible to accidentally expose private data through how data is fetched or passed to components.</p>
<h3 id="tainting">Tainting</h3>
<p>To prevent accidental exposure of private data to the client, you can use React Taint APIs:</p>
<ul>
<li><a href="https://react.dev/reference/react/experimental_taintObjectReference"><code>experimental_taintObjectReference</code></a> for data objects.</li>
<li><a href="https://react.dev/reference/react/experimental_taintUniqueValue"><code>experimental_taintUniqueValue</code></a> for specific values.</li>
</ul>
<p>You can enable usage in your Next.js app with the <a href="#/docs/app/api-reference/config/next-config-js/taint"><code>experimental.taint</code></a> option in <code>next.config.js</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    taint: true,
  },
}</code></pre>
<p>This prevents the tainted objects or values from being passed to the client. However, it's an additional layer of protection, you should still filter and sanitize the data in your <a href="#/docs/app/guides/data-security#data-access-layer">DAL</a> before passing it to React's render context.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>By default, environment variables are only available on the Server. Next.js exposes any environment variable prefixed with <code>NEXT_PUBLIC_</code> to the client. <a href="#/docs/app/guides/environment-variables">Learn more</a>.</li>
<li>Functions and classes are already blocked from being passed to Client Components by default.</li>
</ul>
</blockquote>
<h3 id="preventing-client-side-execution-of-server-only-code">Preventing client-side execution of server-only code</h3>
<p>To prevent server-only code from being executed on the client, you can mark a module with the <a href="https://www.npmjs.com/package/server-only"><code>server-only</code></a> package:</p>
<pre data-lang='ts title="lib/data.ts"'><code>import 'server-only'

//...</code></pre>
<p>This ensures that proprietary code or internal business logic stays on the server by causing a build error if the module is imported in the client environment.</p>
<p>Next.js handles <code>server-only</code> imports internally. The contents of these packages from NPM are not used. However, if your linting rules flag extraneous dependencies, you may install them to avoid issues.</p>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install server-only</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add server-only</code></pre>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add server-only</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add server-only</code></pre>
<p>Read more about <code>server-only</code> in the <a href="#/docs/app/getting-started/server-and-client-components#preventing-environment-poisoning">preventing environment poisoning</a> section.</p>
<h2 id="mutating-data">Mutating Data</h2>
<p>Next.js handles mutations with <a href="https://react.dev/reference/rsc/server-functions">Server Actions</a>.</p>
<h3 id="built-in-server-actions-security-features">Built-in Server Actions Security features</h3>
<p>By default, when a Server Action is created and exported, it is reachable via a direct POST request, not just through your application's UI. This means, even if a Server Action or utility function is not imported elsewhere in your code, it can still be called externally.</p>
<p>To improve security, Next.js has the following built-in features:</p>
<ul>
<li><strong>Secure action IDs:</strong> Next.js creates encrypted, non-deterministic IDs to allow the client to reference and call the Server Action. These IDs are periodically recalculated between builds for enhanced security.</li>
<li><strong>Dead code elimination:</strong> Unused Server Actions (referenced by their IDs) are removed from client bundle to avoid public access.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The IDs are created during compilation and are cached for a maximum of 14 days. They will be regenerated when a new build is initiated or when the build cache is invalidated.
This security improvement reduces the risk in cases where an authentication layer is missing. However, you should still treat Server Actions as reachable via direct POST requests and verify authentication and authorization inside each one.</p>
</blockquote>
<pre data-lang="jsx"><code>// app/actions.js
'use server'

// If this action **is** used in our application, Next.js
// will create a secure ID to allow the client to reference
// and call the Server Action.
export async function updateUserAction(formData) {}

// If this action **is not** used in our application, Next.js
// will automatically remove this code during \`next build\`
// and will not create a public endpoint.
export async function deleteUserAction(formData) {}</code></pre>
<h3 id="validating-client-input">Validating client input</h3>
<p>You should always validate input from client, as they can be easily modified. For example, form data, URL parameters, headers, and searchParams:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>// BAD: Trusting searchParams directly
export default async function Page({ searchParams }) {
  const isAdmin = (await searchParams).isAdmin
  if (isAdmin === 'true') {
    // Vulnerable: relies on untrusted client data
    return &lt;AdminPanel /&gt;
  }
}

// GOOD: Re-verify every time
import { cookies } from 'next/headers'
import { verifyAdmin } from './auth'

export default async function Page() {
  const cookieStore = await cookies()
  const token = cookieStore.get('AUTH_TOKEN')
  const isAdmin = await verifyAdmin(token)

  if (isAdmin) {
    return &lt;AdminPanel /&gt;
  }
}</code></pre>
<h3 id="authentication-and-authorization">Authentication and authorization</h3>
<p>A page-level authentication check does not extend to the Server Actions defined within it. Always re-verify inside the action:</p>
<pre data-lang='tsx highlight={13,14,15,16} title="app/admin/page.tsx"'><code>import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function AdminPage() {
  const session = await auth()
  if (!session?.user?.isAdmin) {
    redirect('/login')
  }

  return (
    &lt;form
      action={async () =&gt; {
        'use server'
        const session = await auth()
        if (!session?.user?.isAdmin) {
          throw new Error('Unauthorized')
        }
        await db.record.deleteMany()
      }}
    &gt;
      &lt;button&gt;Delete Records&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>The highlighted <code>auth()</code> check inside the action is critical. The page-level redirect on line 6 controls which UI is rendered, but the Server Action is a separate entry point and must verify the caller on its own.</p>
<p>Beyond authentication (is the user logged in?), remember to check <strong>authorization</strong> (does this user have permission to act on this specific resource?). This prevents <a href="https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html">Insecure Direct Object Reference (IDOR)</a> vulnerabilities:</p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

export async function deletePost(postId: string) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const post = await db.post.findUnique({ where: { id: postId } })

  // Check that the user owns this resource
  if (post.authorId !== session.user.id) {
    throw new Error('Forbidden')
  }

  await db.post.delete({ where: { id: postId } })
}</code></pre>
<p>Learn more about <a href="#/docs/app/guides/authentication">Authentication</a> in Next.js.</p>
<h3 id="using-a-data-access-layer-for-mutations">Using a Data Access Layer for mutations</h3>
<p>Just as we recommend a <a href="#/docs/app/guides/data-security#data-access-layer">Data Access Layer</a> for reading data, you can apply the same pattern to mutations. This keeps authentication, authorization, and database logic in a dedicated <code>server-only</code> module, while <code>"use server"</code> actions stay thin.</p>
<pre data-lang='ts title="data/posts.ts"'><code>import 'server-only'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

export async function deletePost(postId: string) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const post = await db.post.findUnique({ where: { id: postId } })

  if (post.authorId !== session.user.id) {
    throw new Error('Forbidden')
  }

  await db.post.delete({ where: { id: postId } })
}</code></pre>
<p>The <code>"use server"</code> action then delegates to the DAL:</p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { deletePost } from '@/data/posts'
import { revalidatePath } from 'next/cache'

export async function deletePostAction(postId: string) {
  await deletePost(postId) // Auth + authz happen inside the DAL
  revalidatePath('/posts')
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You can use <code>import 'server-only'</code> in both the Data Access Layer and the <code>"use server"</code> file itself. Both work when the action is imported into a Client Component (for example, to pass it to <code>useActionState</code>), because <code>"use server"</code> modules are resolved in a server-only webpack layer.</p>
</blockquote>
<h3 id="controlling-return-values">Controlling return values</h3>
<p>Server Action return values are serialized and sent to the client. Only return what the UI needs, not raw database records.</p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

// BAD: Returns the full database record, which may include
// internal fields the client should not see.
export async function updateUser(data: FormData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  return db.user.update({
    where: { id: session.user.id },
    data: { name: data.get('name') as string },
  })
}

// GOOD: Returns only what the client needs.
export async function updateUserSafe(data: FormData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  await db.user.update({
    where: { id: session.user.id },
    data: { name: data.get('name') as string },
  })
  return { success: true }
}</code></pre>
<h3 id="rate-limiting">Rate limiting</h3>
<p>For expensive operations (sending emails, writing to a database), consider adding rate limiting to prevent abuse. See the <a href="#/docs/app/guides/backend-for-frontend#rate-limiting">Rate limiting</a> example in the Backend for Frontend guide.</p>
<h3 id="closures-and-encryption">Closures and encryption</h3>
<p>Defining a Server Action inside a component creates a <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures">closure</a> where the action has access to the outer function's scope. For example, the <code>publish</code> action has access to the <code>publishVersion</code> variable:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page() {
  const publishVersion = await getLatestVersion();

  async function publish() {
    "use server";
    if (publishVersion !== await getLatestVersion()) {
      throw new Error('The version has changed since pressing publish');
    }
    ...
  }

  return (
    &lt;form&gt;
      &lt;button formAction={publish}&gt;Publish&lt;/button&gt;
    &lt;/form&gt;
  );
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default async function Page() {
  const publishVersion = await getLatestVersion();

  async function publish() {
    "use server";
    if (publishVersion !== await getLatestVersion()) {
      throw new Error('The version has changed since pressing publish');
    }
    ...
  }

  return (
    &lt;form&gt;
      &lt;button formAction={publish}&gt;Publish&lt;/button&gt;
    &lt;/form&gt;
  );
}</code></pre>
<p>Closures are useful when you need to capture a <em>snapshot</em> of data (e.g. <code>publishVersion</code>) at the time of rendering so that it can be used later when the action is invoked.</p>
<p>However, for this to happen, the captured variables are sent to the client and back to the server when the action is invoked. To prevent sensitive data from being exposed to the client, Next.js automatically encrypts the closed-over variables. A new private key is generated for each action every time a Next.js application is built. This means actions can only be invoked for a specific build.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>We don't recommend relying on encryption alone to prevent sensitive values from being exposed on the client.</p>
</blockquote>
<h3 id="overwriting-encryption-keys-advanced">Overwriting encryption keys (advanced)</h3>
<p>When <strong>self-hosting</strong> your Next.js application across multiple servers, each server instance may end up with a different encryption key, leading to potential inconsistencies.</p>
<p>To mitigate this, you can overwrite the encryption key using the <code>process.env.NEXT_SERVER_ACTIONS_ENCRYPTION_KEY</code> environment variable. Specifying this variable ensures that your encryption keys are persistent across builds, and all server instances use the same key.</p>
<p>The key must be a base64-encoded value whose decoded length matches a valid AES key size (16, 24, or 32 bytes). Next.js generates 32-byte keys by default. You can generate a compatible key using your platform’s cryptographic tools, for example:</p>
<pre data-lang="bash"><code>openssl rand -base64 32</code></pre>
<p>This is an advanced use case where consistent encryption behavior across multiple deployments is critical for your application. Follow standard security practices such as key rotation and signing. See the <a href="#/docs/app/guides/self-hosting#server-functions-encryption-key">Self-Hosting guide</a> for deployment-specific considerations.</p>
<h3 id="allowed-origins-advanced">Allowed origins (advanced)</h3>
<p>Since Server Actions can be invoked in a <code>&lt;form&gt;</code> element, this opens them up to <a href="https://developer.mozilla.org/en-US/docs/Glossary/CSRF">CSRF attacks</a>.</p>
<p>Behind the scenes, Server Actions use the <code>POST</code> method, and only this HTTP method is allowed to invoke them. This prevents most CSRF vulnerabilities in modern browsers, particularly with <a href="https://web.dev/articles/samesite-cookies-explained">SameSite cookies</a> being the default.</p>
<p>As an additional protection, Server Actions in Next.js also compare the <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Origin">Origin header</a> to the <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Host">Host header</a> (or <code>X-Forwarded-Host</code>). If these don't match, the request will be aborted. In other words, Server Actions can only be invoked on the same host as the page that hosts it.</p>
<p>For large applications that use reverse proxies or multi-layered backend architectures (where the server API differs from the production domain), it's recommended to use the <a href="#/docs/app/api-reference/config/next-config-js/serverActions"><code>experimental.serverActions.allowedOrigins</code></a> option to specify additional trusted hosts. The option accepts an array of strings.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
module.exports = {
  experimental: {
    serverActions: {
      allowedOrigins: ['my-proxy.com', '*.my-proxy.com'],
    },
  },
}</code></pre>
<p>Learn more about <a href="https://nextjs.org/blog/security-nextjs-server-components-actions">Security and Server Actions</a>.</p>
<h3 id="avoiding-side-effects-during-rendering">Avoiding side-effects during rendering</h3>
<p>Mutations (e.g. logging out users, updating databases, invalidating caches) should never be a side-effect, either in Server or Client Components. Next.js explicitly prevents setting cookies or triggering cache revalidation within render methods to avoid unintended side effects.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>// BAD: Triggering a mutation during rendering
export default async function Page({ searchParams }) {
  if ((await searchParams).logout) {
    const cookieStore = await cookies()
    cookieStore.delete('AUTH_TOKEN')
  }

  return &lt;UserProfile /&gt;
}</code></pre>
<p>Instead, you should use Server Actions to handle mutations.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>// GOOD: Using Server Actions to handle mutations
import { logout } from './actions'

export default function Page() {
  return (
    &lt;&gt;
      &lt;UserProfile /&gt;
      &lt;form action={logout}&gt;
        &lt;button type="submit"&gt;Logout&lt;/button&gt;
      &lt;/form&gt;
    &lt;/&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Next.js uses <code>POST</code> requests to handle mutations. This prevents accidental side-effects from GET requests, reducing Cross-Site Request Forgery (CSRF) risks.</p>
</blockquote>
<h2 id="auditing">Auditing</h2>
<p>If you're doing an audit of a Next.js project, here are a few things we recommend looking extra at:</p>
<ul>
<li><strong>Data Access Layer:</strong> Is there an established practice for an isolated Data Access Layer? Verify that database packages and environment variables are not imported outside the Data Access Layer.</li>
<li><strong><code>"use client"</code> files:</strong> Are the Component props expecting private data? Are the type signatures overly broad?</li>
<li><strong><code>"use server"</code> files:</strong> Are the Action arguments validated in the action or inside the Data Access Layer? Is the user re-authorized inside the action? Does the action check ownership of the resource (authorization, not just authentication)? Are return values filtered to only what the client needs? Is database access delegated to a <code>server-only</code> Data Access Layer?</li>
<li><strong><code>/[param]/.</code></strong> Folders with brackets are user input. Are params validated?</li>
<li><strong><code>proxy.ts</code> and <code>route.ts</code>:</strong> Have a lot of power. Spend extra time auditing these using traditional techniques. Perform Penetration Testing or Vulnerability Scanning regularly or in alignment with your team's software development lifecycle.</li>
</ul>
<h2 id="next-steps">Next Steps</h2>
<p>Learn more about the topics mentioned in this guide.</p>
<ul>
<li><a href="#/docs/app/guides/authentication">Authentication</a>: Learn how to implement authentication in your Next.js application.</li>
<li><a href="#/docs/app/guides/content-security-policy">Content Security Policy</a>: Learn how to set a Content Security Policy (CSP) for your Next.js application.</li>
<li><a href="#/docs/app/guides/forms">Forms</a>: Learn how to create forms in Next.js with React Server Actions.</li>
<li><a href="#/docs/app/guides/server-actions">Server Actions</a>: How Server Actions work in Next.js, including the single-roundtrip response model, sequential dispatch, security, and caching integration.</li>
</ul>
`
})
