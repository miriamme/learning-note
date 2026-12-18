registerDocument("/docs/app/guides/authentication-with-cache-components", {
  ko: `<p>Cache 컴포넌트가 활성화되어 세션이 요청 시간에 발생하므로 정적 쉘에 미리 렌더링 할 수 없습니다. <code>&lt;Suspense&gt;</code> 경계 뒤에 있는 정통 UI 스트림을, 그리고 세션에서 파생된 데이터는 여전히 캐시 될 수 있습니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<p>예를 들어 암호화된 쿠키 세션에 대한 철저함을 사용하지만, 패턴은 세션이나 인증 라이브러리에 적용됩니다. 완전한 버전의 경우, with-<a href="https://github.com/vvo/iron-session">iron-session</a>-cache-components 예제를 참조하십시오. <a href="https://github.com/vercel/next.js/tree/canary/examples/with-iron-session-cache-components">↗ with-iron-session-cache-components example</a></p>
<h2 id="prerequisites">Prerequisites</h2>
<p><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a> 사용:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<p>이 가이드는 Cache 컴포넌트를 인증하는 코드 패턴을 다룹니다. 요청 시간, 스트리밍 인증 UI 및 <a href="#/docs/app/getting-started/caching">캐싱</a> 세션 파생 데이터에서 세션을 읽습니다. Cache 컴포넌트 (하지 않는 경우, 먼저 캐싱을 읽으십시오)와 이미 로그인에 설정된 세션이 있다고 가정합니다.</p>
<p>이 빌드에 대한 기본 사항, 우리는 두 가지 가이드를 권장합니다 :</p>
<ul>
<li><a href="#/docs/app/guides/authentication">인증</a>은 Sign-up, 로그인, 세션 관리, 권한 및 Data Access Layer를 포함합니다.</li>
<li><a href="#/docs/app/guides/data-security">Data Security</a>는 서버 및 민감한 데이터에 대한 데이터 액세스를 유지하고 클라이언트에서 보호합니다.</li>
</ul>
<h2 id="migrating-an-existing-app">기존 앱 마이그레이션</h2>
<p>Cache 컴포넌트 활성화, 즉시 탐색 유효성 플래그는 세션을 읽는 모든 경로, 요청이 정적 쉘에 미리 렌더링 될 수 없기 때문에. 배송 전에 모든 것을 해결하지 못했습니다. <a href="#/docs/app/guides/instant-navigation#opting-out">export const instant = false</a>을 페이지 또는 레이아웃에 설정하여 서버에서 차단을 유지하고 한 번에 한 번의 경로 아래 패턴을 채택합니다. 전체 이동 워크플로우를 위해서는 Cache 컴포넌트로 마이그레이션을 볼 수 있습니다. <a href="#/docs/app/guides/migrating-to-cache-components#following-validation">↗ 캐시 컴포넌트로 이전</a></p>
<h2 id="step-1-read-the-current-user">단계 1: 현재 사용자를 읽으십시오</h2>
<p>현재 사용자를 읽는 세션 쿠키, 다음 사용자를 찾습니다. 요청은 정적 쉘의 일부가 될 수 없습니다. 따라서 항상 <a href="#/docs/app/api-reference/file-conventions/loading">&lt;Suspense&gt;</a> 경계와 스트림 뒤에 앉아 모든 탐색에.</p>
<p>사용자 세션이 시간 동안 유효하기 때문에 캐시 수명을 추가하면 프레임워크가 미리 표시되어 그 내용이 앞서 있습니다.</p>
<p>서버 측 지시어는 평생을 줄 수 없지만, 일반 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 또는 <a href="#/docs/app/api-reference/directives/use-cache-remote">use cache: remote</a>는 <code>cookies()</code>로 호출할 수 없으며, 값을 추출하고 하나에서 전달할 수 없습니다. <a href="#/docs/app/getting-started/caching#passing-runtime-values-to-cached-functions">↗ extract the value and pass it in</a></p>
<ul>
<li>세션 돕는 자체 코드를 내부에 쿠키를 읽습니다. 그래서 들어 올리는 것은 없습니다.</li>
<li>현재 시간 (철저 <code>unsealData</code>는 만료된 물개를 거부)에 대한 토큰의 만료를 비교하여, 읽는 요청 및 시간 의존합니다.</li>
</ul>
<p><a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>이 필요한 것은: <code>cookies()</code>와 <code>headers()</code>를 직접 읽고, 브라우저에서 결과를 유지하고 서버에서 절대로.</p>
<p>브라우저에서 개인 범위가 유지되므로 서버에서 캐시가 없습니다. 서버에서 캐시하려면 값 (예를 들어 <code>userId</code>, 예를 들어)을 추출하고 일반 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 또는 <a href="#/docs/app/api-reference/directives/use-cache-remote">use cache: remote</a>로 전달하십시오. 같은 패턴 캐시 데이터는 세션에서 파생, 단계 4에 덮여 <a href="#/docs/app/guides/authentication-with-cache-components#step-4-cache-session-derived-data">↗ Step 4</a></p>
<pre data-lang='tsx title="lib/session.ts"'><code>import 'server-only'
import { cookies } from 'next/headers'
import { sealData, unsealData } from 'iron-session'

export type SessionData = {
  userId?: string
}

const COOKIE_NAME = 'app_session'
const password = process.env.SESSION_PASSWORD!

export async function getSession(): Promise&lt;SessionData&gt; {
  const cookie = (await cookies()).get(COOKIE_NAME)?.value
  if (!cookie) {
    return {}
  }
  return unsealData&lt;SessionData&gt;(cookie, { password })
}</code></pre>
<pre data-lang='tsx title="lib/auth.ts"'><code>import 'server-only'
import { redirect } from 'next/navigation'
import { getSession } from './session'
import { findUserById } from './data'

export type User = {
  id: string
  name: string
}

export async function getCurrentUser(): Promise&lt;User&gt; {
  'use cache: private'

  const { userId } = await getSession()
  if (!userId) {
    redirect('/login')
  }

  const user = await findUserById(userId)
  if (!user) {
    redirect('/login')
  }

  return { id: user.id, name: user.name }
}</code></pre>
<p><code>redirect()</code> 통화는 값이 반환되지 않고 렌더링을 중단하려고 던집니다. 그렇지 않으면 캐시되지 않습니다. 해결 된 사용자 만입니다.</p>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>은 <code>cookies()</code>, <code>headers()</code> 및 <code>searchParams</code>를 수락하지만 <a href="#/docs/app/api-reference/functions/connection">connection()</a>는 안됩니다. 전체 목록의 <code>use cache: private</code>을 참조하십시오.</p>
</blockquote>
<h2 id="step-2-show-the-user-without-blocking-the-page">Step 2: 페이지를 차단하지 않고 사용자 표시</h2>
<p>세션을 읽는 컴포넌트는 <a href="#/docs/app/api-reference/file-conventions/loading">&lt;Suspense&gt;</a> 경계 뒤에 앉아야 합니다. Cache 컴포넌트로, 저장 쿠키() 외부 경계는 빌드 오류입니다. 경계는 또한 페이지의 나머지를 빨리 유지하고 있습니다. 정적 쉘에 어떤 외부 그것 prerenders 및 즉시 적재, 그것으로 정적 또는 <a href="#/docs/app/api-reference/directives/use-cache">사용 캐시</a>에서 감싸고 그것의 자신의 주작용 자료를 읽지 않습니다. 경계 뒤에 단면은 요청을 기다립니다. <a href="#/docs/app/getting-started/caching#prerendering">↗ static shell</a></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { Suspense } from 'react'
import { getCurrentUser } from '@/lib/auth'
import { getAnnouncements } from '@/lib/data'

export default function Page() {
  return (
    &lt;main&gt;
      {/* Cached, so it prerenders into the static shell */}
      &lt;Announcements /&gt;

      {/* Reads the session, so it streams in behind the boundary */}
      &lt;Suspense fallback={&lt;p&gt;Loading your dashboard…&lt;/p&gt;}&gt;
        &lt;Dashboard /&gt;
      &lt;/Suspense&gt;
    &lt;/main&gt;
  )
}

async function Announcements() {
  'use cache'
  const announcements = await getAnnouncements()
  return (
    &lt;ul&gt;
      {announcements.map((announcement) =&gt; (
        &lt;li key={announcement}&gt;{announcement}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

async function Dashboard() {
  const user = await getCurrentUser()
  return &lt;h1&gt;Welcome, {user.name}&lt;/h1&gt;
}</code></pre>
<p>레이아웃의 세션에 상단 레벨 <code>await</code>은 <code>{children}</code>, 그 요청에 따라 전체 세그먼트를 보유하므로 경계 내부에 컴포넌트로 밀어줍니다. 아래에서 동적 액세스를 푸시하십시오. <a href="#/docs/app/guides/streaming#push-dynamic-access-down">↗ 푸시 동적 액세스 다운</a></p>
<blockquote>
<p>알아 두기</p>
<p><code>getCurrentUser</code> 세션을 읽고, 그것을 확인하고, 좁은 사용자를 반환합니다. 하나의 함수에 대한 읽음을 집중시키는 것은 데이터 액세스 레이어 패턴입니다. <a href="#/docs/app/guides/authentication#creating-a-data-access-layer-dal">↗ Data Access Layer</a></p>
</blockquote>
<h2 id="step-3-share-the-user-across-components">Step 3: 컴포넌트에 따라 사용자를 공유</h2>
<p>사용자를 필요로 하는 모든 컴포넌트에서 세션을 다시 읽는 것은 없습니다. 한 번 읽고, 그 후에 당신이 좋아하는 만큼 많은 서버와 클라이언트 성분에 그것을 읽으십시오.</p>
<p>서버 컴포넌트는 <code>getCurrentUser()</code>을 직접 호출 할 수 있습니다. 프로 드릴링 없이 클라이언트 컴포넌트를 도달하려면, 약속을 한 번 만들고, 상황에 따라 전달하고, <a href="https://react.dev/reference/react/use">use()</a>로 뽑아. <code>getCurrentUser()</code>이 <code>use cache: private</code>을 사용하더라도 레이아웃의 상단에 약속을 만들 수 있습니다. 일반 패턴을 위해 Context Provider 내에서 React의 <code>use</code>를 사용하여 볼 수 있습니다. <a href="#/docs/app/guides/single-page-applications#using-reacts-use-within-a-context-provider">↗ Context Provider 내에서 React의 사용 사용</a></p>
<pre data-lang='tsx title="app/user-provider.tsx"'><code>'use client'

import { createContext, use } from 'react'
import type { ReactNode } from 'react'
import type { User } from '@/lib/auth'

const UserContext = createContext&lt;Promise&lt;User&gt; | null&gt;(null)

export function UserProvider({
  userPromise,
  children,
}: {
  userPromise: Promise&lt;User&gt;
  children: ReactNode
}) {
  return &lt;UserContext value={userPromise}&gt;{children}&lt;/UserContext&gt;
}

export function useUser() {
  const userPromise = use(UserContext)
  if (!userPromise) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return use(userPromise)
}</code></pre>
<p>서버 컴포넌트는 약속을 만들고 그것을 기다리지 않고 공급자에 손을 만듭니다. 각 소비자는 <code>&lt;Suspense&gt;</code> 경계 뒤에 그것을 읽습니다, 그래서 레이아웃의 나머지는 세션에 대기 없이 렌더링 할 수 있습니다:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>function Dashboard() {
  const userPromise = getCurrentUser()

  return (
    &lt;UserProvider userPromise={userPromise}&gt;
      &lt;Suspense fallback={&lt;span&gt;Loading…&lt;/span&gt;}&gt;
        &lt;UserBadge /&gt;
      &lt;/Suspense&gt;
    &lt;/UserProvider&gt;
  )
}</code></pre>
<p>클라이언트 컴포넌트는 현재 사용자를 얻기 위해 <code>useUser()</code> 호출. 약속이 해결 될 때까지 <code>use()</code> suspends 때문에 <code>&lt;Suspense&gt;</code> 경계 뒤에 컴포넌트를 유지:</p>
<pre data-lang='tsx title="app/user-badge.tsx"'><code>'use client'

import { useUser } from './user-provider'

export function UserBadge() {
  const user = useUser()
  return &lt;span&gt;Signed in as {user.name}&lt;/span&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>클라이언트가 필요로 하는지 만 노출합니다. <code>getCurrentUser</code> 돕는자는 원시 세션보다 좁은 <code>{ id, name }</code>를 반환합니다. 클라이언트에 도달하여 민감한 필드를 유지하려면 <a href="https://react.dev/reference/react/experimental_taintUniqueValue">taintUniqueValue</a>를 참조하십시오.</p>
</blockquote>
<h2 id="step-4-cache-session-derived-data">4단계: 캐시 세션 파생된 데이터</h2>
<p>이제 사용자가 있는 경우, 두 가지 방법으로 데이터를 읽을 수 있습니다. 일반 <a href="#/docs/app/api-reference/directives/use-cache">use cache</a> 함수로 사용자 ID를 전달하면 서버의 결과를 유지하고, id(현금 키의 일부가 됩니다)에 의해 키가 나올 수 있는 <a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>가 나중에 유효하게 됩니다. <a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a> 범위 내에서 읽으십시오 브라우저에서 유지, 서버에서 절대, 특정 데이터 서버 측을 저장 할 때 필요한 경우, 심지어 ephemerally. 예를 들어, 이 노트가 태그되어 변경 될 때 새로 고침됩니다. <a href="#/docs/app/api-reference/directives/use-cache#cache-keys">↗ cache key</a></p>
<p>일반 <code>use cache</code> 범위는 <code>cookies()</code>를 읽을 수 없습니다, 그래서 내보내기한 기능은 사용자를 해결하고 캐시 된 기능에 id를 전달합니다:</p>
<pre data-lang='tsx title="lib/data.ts"'><code>import 'server-only'
import { cacheLife, cacheTag } from 'next/cache'
import { getCurrentUser } from './auth'

export async function getNotes() {
  const user = await getCurrentUser()
  return getNotesByUserId(user.id)
}

async function getNotesByUserId(userId: string) {
  'use cache'
  cacheTag(\`notes:\${userId}\`)
  cacheLife('minutes')

  return db.query.notes.findMany({
    where: (notes, { eq }) =&gt; eq(notes.userId, userId),
  })
}</code></pre>
<p><code>getNotesByUserId</code>을 유지하면 콜러가 다른 ID를 통과하여 다른 사용자의 메모를 요청할 수 없습니다. 내보내기 된 겟터 내부 사용자를 해결하는 것은 그 안전이 무엇인지입니다. 데이터 보안을 참조하십시오. <a href="#/docs/app/guides/data-security#data-access-layer">↗ Data Security</a></p>
<p>노트 렌더링 서버 컴포넌트에서 호출합니다. 전달할 사용자 ID가 없으며 getter 내부 <code>getCurrentUser()</code> 호출은 개인 캐시를 표시하므로 세션이 다시 읽지 않습니다.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>async function Notes() {
  const notes = await getNotes()
  // ...
}</code></pre>
<blockquote>
<p>알고 좋은: 캐시 키 및 태그는 일반 텍스트에 저장됩니다. 캐시된 함수의 인수와 캡처된 변수는 캐시 키로 일렬화되고 <code>cacheTag</code> 값은 쓰여져 있습니다. Neither는 해시됩니다. 기본 캐시는 일반 텍스트 맵 키와 태그 목록으로 저장되며 원격 캐시는 동일한 방법을받습니다. 사용자 ID와 같은 안정 식별자에 키와 태그, 그리고 비밀과 민감한 개인 데이터 유지 (tokens, 암호, 원시 이메일) 인수 및 태그. <a href="#/docs/app/api-reference/directives/use-cache-remote">↗ remote cache</a></p>
</blockquote>
<p>서버에서, 일반 <code>use cache</code>은 메모리에 항목이 최고의 노력으로 유지: 그것은 압력 아래에서 evicted, 서버가없는, 인스턴스를 통해 지속되지 않습니다. 그 데이터가 인스턴스와 요청에 따라 생존해야 하는 경우, <a href="#/docs/app/api-reference/directives/use-cache-remote">use cache: remote</a>로 내구성이 뛰어나고, 공유된 스토리지를 선택하면, 캐시 키가 여러분의 히트 속도를 선택하게 됩니다. <a href="#/docs/app/api-reference/directives/use-cache-remote#cache-key-considerations">↗ the cache key you choose</a></p>
<h2 id="step-5-update-session-derived-data">5단계: 세션 파생된 데이터 업데이트</h2>
<p><a href="#/docs/app/getting-started/mutating-data">Server Action</a>이 사용자의 데이터를 변경할 때 <a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>을 동일한 태그로 호출하여 캐시 된 항목을 새로 고침합니다. 세션을 다시 읽어서 클라이언트를 신뢰하는 것보다는 스스로를 인증합니다. 왜 이런 문제에 대해 Server Actions에 대한 인증 참조. <a href="#/docs/app/guides/authentication#server-actions">↗ authentication with Server Actions</a></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'
import { redirect } from 'next/navigation'
import { updateTag } from 'next/cache'
import { getSession } from '@/lib/session'
import { saveNote } from '@/lib/data'

export async function addNote(formData: FormData) {
  const { userId } = await getSession()
  if (!userId) {
    redirect('/login')
  }

  const note = String(formData.get('note') ?? '').trim()
  if (note) {
    await saveNote(userId, note)
    updateTag(\`notes:\${userId}\`)
  }
}</code></pre>
<h2 id="step-6-make-authenticated-navigations-instant">6 단계 : 즉시 인증 된 탐색</h2>
<p>이미 일생이, 그래서이 주로 자신의 일에 발생합니다. <code>use cache: private</code> 범위는 <code>default</code> 프로파일을 사용합니다 (<code>stale</code> 분 5 분) 한 번 설정하지 않고 세션을 읽는 경로는 정통 내용, 미리 흠뻑 빠르며 세션 당 캐시 된 영구적 인 내용으로 제한 된 앱 쉘을 생성합니다. 이미 즉시에 대한 탐색. <a href="#/docs/app/api-reference/functions/cacheLife#preset-cache-profiles">↗ default profile</a> <a href="#/docs/app/glossary#app-shell">↗ App Shell</a></p>
<p>두 가지가 그것을 유지하는 것</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/cacheLife">cacheLife</a>로 평생을 조정하면 30 초 이상 <code>stale</code>를 유지하십시오. 그 아래 범위는 미리 흠뻑 빠릅니다. <code>cacheLife</code> 클라이언트 캐시 동작을 참조하십시오. <a href="#/docs/app/api-reference/functions/cacheLife#client-cache-behavior">↗ cacheLife client cache behavior</a></li>
<li>URL (<code>params</code> 또는 <code>searchParams</code> 값)에 따라 달라지는 경로는 링크에서 <a href="#/docs/app/api-reference/components/link#prefetch">&lt;Link prefetch={true}&gt;</a>가 필요합니다. 클릭 한 클릭의 앞 링크 데이터를 해결하는 <a href="#/docs/app/guides/optimizing-prefetching">per-link prefetching</a>으로 선택하면 됩니다.</li>
</ul>
<pre data-lang='tsx title="app/page.tsx"'><code>&lt;Link href={\`/notes/\${note.id}\`} prefetch={true}&gt;
  {note.text}
&lt;/Link&gt;</code></pre>
<p>대상은 <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a>이 필요합니다. <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">partialPrefetching</a> 플래그를 활성화하거나 세그먼트에 <code>prefetch = 'partial'</code>를 설정합니다. 대기가 가치가있는 버팀대를 추가하십시오. 즉, 링크 당 서버 인발 비용을 지불하므로 <code>/chat/[id]</code> 링크의 측면 막대는 품목 당 비용을 지불합니다.</p>
<h2 id="common-pitfalls">Common pitfalls</h2>
<ul>
<li><code>cookies()</code> 또는 <code>headers()</code>를 일반 <code>use cache</code> 기능 안쪽에 읽으십시오. 이 던지기. 외부 요청을 읽고 값을 전달하거나 <code>use cache: private</code>를 사용하십시오.</li>
<li>캐시 키 또는 태그에 비밀 또는 개인 데이터를 넣어. Arguments 및 <code>cacheTag</code> 값은 일반 텍스트에 저장됩니다. 민감한 입력에 상관없이 안정적인 식별자에 키 및 태그.</li>
<li>클라이언트를 인증합니다. UI 체크는 요소를 숨기고 있지만 데이터를 보호하지 않습니다. 모든 서버 행동 및 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>에서 세션을 다시 검증하고 데이터를 닫습니다. 권한 확인을 참조하십시오. <a href="#/docs/app/guides/authentication#authorization">↗ Authorization</a></li>
</ul>
<h2 id="next-steps">다음 단계</h2>
<p>Next.js에서 인증, 캐싱 및 사전 표를 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/guides/authentication">인증</a>: Next.js 애플리케이션에서 인증을 구현하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/getting-started/caching">캐싱</a> — 데이터와 UI를 캐시합니다.</li>
<li><a href="#/docs/app/getting-started/fetching-data">데이터 가져오기</a> — 데이터를 가져오고 해당 데이터에 의존하는 콘텐츠를 스트리밍합니다.</li>
<li>최적화된 prefetching: URL 데이터를 다시 녹아, App Shell에서 세션 데이터를 포함하거나, 나중에 탐색 단계로 비싼 작업을 방어. <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></li>
<li>캐시를 사용: 개인: "<a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>" 지시어를 사용하여 runtime request APIs에 접근하는 함수를 캐시하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>: Next.js 애플리케이션에서 캐시 유효성을 관리하기 위해 cacheTag 함수를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Next.js에서 캐시 컴포넌트를 활성화하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>With <a href="#/docs/app/getting-started/caching">Cache Components</a> enabled, a session read happens at request time, so it can't be prerendered into the static shell. Authenticated UI streams in behind a <code>&lt;Suspense&gt;</code> boundary instead, and data derived from the session can still be cached.</p>
<p>The examples use <a href="https://github.com/vvo/iron-session">iron-session</a> for encrypted cookie sessions, but the patterns apply to any session or authentication library. For a complete, runnable version, see the <a href="https://github.com/vercel/next.js/tree/canary/examples/with-iron-session-cache-components">with-iron-session-cache-components example</a>.</p>
<h2 id="prerequisites">Prerequisites</h2>
<p>Enable <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a>:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<p>This guide covers code patterns for authentication with Cache Components: reading the session at request time, streaming authenticated UI, and caching session-derived data. It assumes you're comfortable with Cache Components (if not, read <a href="#/docs/app/getting-started/caching">Caching</a> first) and that you already have a session set on login.</p>
<p>For the fundamentals this builds on, we recommend two guides:</p>
<ul>
<li><a href="#/docs/app/guides/authentication">Authentication</a> covers sign-up, login, session management, authorization, and the Data Access Layer.</li>
<li><a href="#/docs/app/guides/data-security">Data Security</a> covers keeping data access on the server and sensitive data off the client.</li>
</ul>
<h2 id="migrating-an-existing-app">Migrating an existing app</h2>
<p>With Cache Components enabled, instant navigation validation flags every route that reads the session, because a request read can't be prerendered into the static shell. You don't have to resolve them all before shipping. Set <a href="#/docs/app/guides/instant-navigation#opting-out"><code>export const instant = false</code></a> on the page or layout to let it keep blocking on the server, then adopt the patterns below one route at a time. For the full migration workflow, see <a href="#/docs/app/guides/migrating-to-cache-components#following-validation">Migrating to Cache Components</a>.</p>
<h2 id="step-1-read-the-current-user">Step 1: Read the current user</h2>
<p>Reading the current user reads the session cookie, then looks the user up. A request read can't be part of the static shell, so it always sits behind a <a href="#/docs/app/api-reference/file-conventions/loading"><code>&lt;Suspense&gt;</code></a> boundary and streams in on every navigation.</p>
<p>Because a user session is valid for a period of time, adding a cache lifetime lets the framework prefetch that content ahead of time.</p>
<p>The server-side directives can't give it that lifetime, though: neither a plain <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> nor <a href="#/docs/app/api-reference/directives/use-cache-remote"><code>use cache: remote</code></a> can call <code>cookies()</code>, and you can't <a href="#/docs/app/getting-started/caching#passing-runtime-values-to-cached-functions">extract the value and pass it in</a> either, because:</p>
<ul>
<li>A session helper reads the cookie deep inside its own code, so there's nothing to lift out.</li>
<li>Validating it compares a token's expiry against the current time (iron-session's <code>unsealData</code> rejects an expired seal), so the read is request- and time-dependent.</li>
</ul>
<p>That's what <a href="#/docs/app/api-reference/directives/use-cache-private"><code>use cache: private</code></a> is for: it reads <code>cookies()</code> and <code>headers()</code> directly, keeping the result in the browser only, never on the server.</p>
<p>A private scope stays in the browser, so it never caches on the server. To cache on the server instead, extract a value (the <code>userId</code>, for example) and pass it into a plain <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> or <a href="#/docs/app/api-reference/directives/use-cache-remote"><code>use cache: remote</code></a>. The same pattern caches data derived from the session, covered in <a href="#/docs/app/guides/authentication-with-cache-components#step-4-cache-session-derived-data">Step 4</a>.</p>
<pre data-lang='tsx title="lib/session.ts"'><code>import 'server-only'
import { cookies } from 'next/headers'
import { sealData, unsealData } from 'iron-session'

export type SessionData = {
  userId?: string
}

const COOKIE_NAME = 'app_session'
const password = process.env.SESSION_PASSWORD!

export async function getSession(): Promise&lt;SessionData&gt; {
  const cookie = (await cookies()).get(COOKIE_NAME)?.value
  if (!cookie) {
    return {}
  }
  return unsealData&lt;SessionData&gt;(cookie, { password })
}</code></pre>
<pre data-lang='tsx title="lib/auth.ts"'><code>import 'server-only'
import { redirect } from 'next/navigation'
import { getSession } from './session'
import { findUserById } from './data'

export type User = {
  id: string
  name: string
}

export async function getCurrentUser(): Promise&lt;User&gt; {
  'use cache: private'

  const { userId } = await getSession()
  if (!userId) {
    redirect('/login')
  }

  const user = await findUserById(userId)
  if (!user) {
    redirect('/login')
  }

  return { id: user.id, name: user.name }
}</code></pre>
<p>The <code>redirect()</code> calls throw to interrupt rendering rather than return a value, so they aren't cached. Only a resolved user is.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>use cache: private</code> accepts <code>cookies()</code>, <code>headers()</code>, and <code>searchParams</code>, but not <a href="#/docs/app/api-reference/functions/connection"><code>connection()</code></a>. See <a href="#/docs/app/api-reference/directives/use-cache-private"><code>use cache: private</code></a> for the full list.</p>
</blockquote>
<h2 id="step-2-show-the-user-without-blocking-the-page">Step 2: Show the user without blocking the page</h2>
<p>A component that reads the session must sit behind a <a href="#/docs/app/api-reference/file-conventions/loading"><code>&lt;Suspense&gt;</code></a> boundary. With Cache Components, reading <code>cookies()</code> outside a boundary is a build error. The boundary is also what keeps the rest of the page fast. Anything outside it prerenders into the <a href="#/docs/app/getting-started/caching#prerendering">static shell</a> and loads instantly, as long as it's static or wrapped in <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> and doesn't read runtime data of its own. Only the section behind the boundary waits for the request.</p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { Suspense } from 'react'
import { getCurrentUser } from '@/lib/auth'
import { getAnnouncements } from '@/lib/data'

export default function Page() {
  return (
    &lt;main&gt;
      {/* Cached, so it prerenders into the static shell */}
      &lt;Announcements /&gt;

      {/* Reads the session, so it streams in behind the boundary */}
      &lt;Suspense fallback={&lt;p&gt;Loading your dashboard…&lt;/p&gt;}&gt;
        &lt;Dashboard /&gt;
      &lt;/Suspense&gt;
    &lt;/main&gt;
  )
}

async function Announcements() {
  'use cache'
  const announcements = await getAnnouncements()
  return (
    &lt;ul&gt;
      {announcements.map((announcement) =&gt; (
        &lt;li key={announcement}&gt;{announcement}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

async function Dashboard() {
  const user = await getCurrentUser()
  return &lt;h1&gt;Welcome, {user.name}&lt;/h1&gt;
}</code></pre>
<p>A top-level <code>await</code> on the session in a layout holds the whole segment, including <code>{children}</code>, behind that request, so push it into a component inside a boundary. See <a href="#/docs/app/guides/streaming#push-dynamic-access-down">Push dynamic access down</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>getCurrentUser</code> reads the session, checks it, and returns a narrow user. Centralizing those reads in one function is the <a href="#/docs/app/guides/authentication#creating-a-data-access-layer-dal">Data Access Layer</a> pattern.</p>
</blockquote>
<h2 id="step-3-share-the-user-across-components">Step 3: Share the user across components</h2>
<p>You don't have to read the session again in every component that needs the user. Read it once, then hand it to as many Server and Client Components as you like.</p>
<p>Server Components can call <code>getCurrentUser()</code> directly. To reach Client Components without prop drilling, create the promise once, pass it through context, and unwrap it with <a href="https://react.dev/reference/react/use"><code>use()</code></a>. You can create the promise at the top of a layout even when <code>getCurrentUser()</code> uses <code>use cache: private</code>. For the general pattern, see <a href="#/docs/app/guides/single-page-applications#using-reacts-use-within-a-context-provider">Using React's <code>use</code> within a Context Provider</a>.</p>
<pre data-lang='tsx title="app/user-provider.tsx"'><code>'use client'

import { createContext, use } from 'react'
import type { ReactNode } from 'react'
import type { User } from '@/lib/auth'

const UserContext = createContext&lt;Promise&lt;User&gt; | null&gt;(null)

export function UserProvider({
  userPromise,
  children,
}: {
  userPromise: Promise&lt;User&gt;
  children: ReactNode
}) {
  return &lt;UserContext value={userPromise}&gt;{children}&lt;/UserContext&gt;
}

export function useUser() {
  const userPromise = use(UserContext)
  if (!userPromise) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return use(userPromise)
}</code></pre>
<p>The Server Component creates the promise and hands it to the provider without awaiting it. Each consumer then reads it behind a <code>&lt;Suspense&gt;</code> boundary, so the rest of the layout can render without waiting on the session:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>function Dashboard() {
  const userPromise = getCurrentUser()

  return (
    &lt;UserProvider userPromise={userPromise}&gt;
      &lt;Suspense fallback={&lt;span&gt;Loading…&lt;/span&gt;}&gt;
        &lt;UserBadge /&gt;
      &lt;/Suspense&gt;
    &lt;/UserProvider&gt;
  )
}</code></pre>
<p>Client Components call <code>useUser()</code> to get the current user. Because <code>use()</code> suspends until the promise resolves, keep the component behind a <code>&lt;Suspense&gt;</code> boundary:</p>
<pre data-lang='tsx title="app/user-badge.tsx"'><code>'use client'

import { useUser } from './user-provider'

export function UserBadge() {
  const user = useUser()
  return &lt;span&gt;Signed in as {user.name}&lt;/span&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Expose only what the client needs. The <code>getCurrentUser</code> helper returns a narrow <code>{ id, name }</code> rather than the raw session. To keep sensitive fields from reaching the client, see <a href="https://react.dev/reference/react/experimental_taintUniqueValue"><code>taintUniqueValue</code></a>.</p>
</blockquote>
<h2 id="step-4-cache-session-derived-data">Step 4: Cache session-derived data</h2>
<p>Now that you have the user, you can cache the data you fetch for them in one of two ways. Passing the user id into a plain <a href="#/docs/app/api-reference/directives/use-cache"><code>use cache</code></a> function keeps the result on the server, keyed by the id (it becomes part of the <a href="#/docs/app/api-reference/directives/use-cache#cache-keys">cache key</a>), where a <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag</code></a> can invalidate it later. Reading it inside a <a href="#/docs/app/api-reference/directives/use-cache-private"><code>use cache: private</code></a> scope keeps it in the browser only, never on the server, which matters when requirements forbid storing certain data server-side, even ephemerally. The example passes the id, since these notes are tagged and refreshed when they change.</p>
<p>A plain <code>use cache</code> scope can't read <code>cookies()</code>, so the exported function resolves the user and passes just the id to the cached function:</p>
<pre data-lang='tsx title="lib/data.ts"'><code>import 'server-only'
import { cacheLife, cacheTag } from 'next/cache'
import { getCurrentUser } from './auth'

export async function getNotes() {
  const user = await getCurrentUser()
  return getNotesByUserId(user.id)
}

async function getNotesByUserId(userId: string) {
  'use cache'
  cacheTag(\`notes:\${userId}\`)
  cacheLife('minutes')

  return db.query.notes.findMany({
    where: (notes, { eq }) =&gt; eq(notes.userId, userId),
  })
}</code></pre>
<p>Keep <code>getNotesByUserId</code> unexported so a caller can't request another user's notes by passing a different id. Resolving the user inside the exported getter is what makes that safe. See <a href="#/docs/app/guides/data-security#data-access-layer">Data Security</a>.</p>
<p>Call it from a Server Component that renders the notes. There's no user id to pass, and the <code>getCurrentUser()</code> call inside the getter hits the private cache, so the session isn't read again:</p>
<pre data-lang='tsx title="app/page.tsx"'><code>async function Notes() {
  const notes = await getNotes()
  // ...
}</code></pre>
<blockquote>
<p><strong>Good to know: cache keys and tags are stored in plain text.</strong> A cached function's arguments and captured variables are serialized into its cache key, and <code>cacheTag</code> values are stored as written. Neither is hashed: the default cache holds them as plain-text map keys and tag lists, and a <a href="#/docs/app/api-reference/directives/use-cache-remote">remote cache</a> receives them the same way. Key and tag on a stable identifier like the user id, and keep secrets and sensitive personal data (tokens, passwords, raw emails) out of arguments and tags.</p>
</blockquote>
<p>On the server, plain <code>use cache</code> keeps the entry in memory as a best effort: it's evicted under pressure and, in serverless, doesn't persist across instances. If that data must survive across instances and requests, opt into <a href="#/docs/app/api-reference/directives/use-cache-remote"><code>use cache: remote</code></a> for durable, shared storage, where <a href="#/docs/app/api-reference/directives/use-cache-remote#cache-key-considerations">the cache key you choose</a> drives your hit rate.</p>
<h2 id="step-5-update-session-derived-data">Step 5: Update session-derived data</h2>
<p>When a <a href="#/docs/app/getting-started/mutating-data">Server Action</a> changes a user's data, call <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a> with the same tag to refresh the cached entry. Re-read the session inside the action so it authorizes itself rather than trusting the client. See <a href="#/docs/app/guides/authentication#server-actions">authentication with Server Actions</a> for why this matters.</p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'
import { redirect } from 'next/navigation'
import { updateTag } from 'next/cache'
import { getSession } from '@/lib/session'
import { saveNote } from '@/lib/data'

export async function addNote(formData: FormData) {
  const { userId } = await getSession()
  if (!userId) {
    redirect('/login')
  }

  const note = String(formData.get('note') ?? '').trim()
  if (note) {
    await saveNote(userId, note)
    updateTag(\`notes:\${userId}\`)
  }
}</code></pre>
<h2 id="step-6-make-authenticated-navigations-instant">Step 6: Make authenticated navigations instant</h2>
<p>Cached reads already have a lifetime, so this mostly happens on its own. A <code>use cache: private</code> scope uses the <a href="#/docs/app/api-reference/functions/cacheLife#preset-cache-profiles"><code>default</code> profile</a> (a five-minute <code>stale</code>) unless you set one, and a route that reads the session produces a per-session <a href="#/docs/app/glossary#app-shell">App Shell</a> with the authenticated content, prefetched and cached per session. Navigations to it are already instant.</p>
<p>Two things keep it that way:</p>
<ul>
<li>If you tune the lifetime with <a href="#/docs/app/api-reference/functions/cacheLife"><code>cacheLife</code></a>, keep <code>stale</code> at 30 seconds or more. Below that, the scope drops out of prefetching. See <a href="#/docs/app/api-reference/functions/cacheLife#client-cache-behavior"><code>cacheLife</code> client cache behavior</a>.</li>
<li>A route that <em>also</em> depends on the URL (a <code>params</code> or <code>searchParams</code> value) needs <a href="#/docs/app/api-reference/components/link#prefetch"><code>&lt;Link prefetch={true}&gt;</code></a> on the links pointing at it. That opts into <a href="#/docs/app/guides/optimizing-prefetching">per-link prefetching</a>, which resolves the per-link data ahead of the click.</li>
</ul>
<pre data-lang='tsx title="app/page.tsx"'><code>&lt;Link href={\`/notes/\${note.id}\`} prefetch={true}&gt;
  {note.text}
&lt;/Link&gt;</code></pre>
<p>The destination needs <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a> for this, so enable the <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching"><code>partialPrefetching</code></a> flag or set <code>prefetch = 'partial'</code> on the segment. Add the prop where the wait is worth it: that prefetch costs one server invocation per link, so a sidebar of <code>/chat/[id]</code> links pays that cost per item.</p>
<h2 id="common-pitfalls">Common pitfalls</h2>
<ul>
<li><strong>Reading <code>cookies()</code> or <code>headers()</code> inside a plain <code>use cache</code> function.</strong> This throws. Read the request outside and pass the value in, or use <code>use cache: private</code>.</li>
<li><strong>Putting secrets or personal data in cache keys or tags.</strong> Arguments and <code>cacheTag</code> values are stored in plain text. Key and tag on a stable identifier, not on sensitive input.</li>
<li><strong>Trusting the client for authorization.</strong> UI checks hide elements, but they don't protect data. Re-verify the session in every Server Action and <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>, close to the data. See <a href="#/docs/app/guides/authentication#authorization">Authorization</a>.</li>
</ul>
<h2 id="next-steps">Next Steps</h2>
<p>Learn more about authentication, caching, and prefetching in Next.js.</p>
<ul>
<li><a href="#/docs/app/guides/authentication">Authentication</a>: Learn how to implement authentication in your Next.js application.</li>
<li><a href="#/docs/app/getting-started/caching">Caching</a>: Learn how to cache data and UI in Next.js</li>
<li><a href="#/docs/app/getting-started/fetching-data">Fetching Data</a>: Learn how to fetch data and stream content that depends on data.</li>
<li><a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a>: Resolve per-link URL data, include session data in the App Shell, or defer expensive work to a later navigation stage.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache-private">use cache: private</a>: Learn how to use the "use cache: private" directive to cache functions that access runtime request APIs.</li>
<li><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>: Learn how to use the cacheTag function to manage cache invalidation in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>: Learn how to enable the cacheComponents flag in Next.js.</li>
</ul>
`
})
