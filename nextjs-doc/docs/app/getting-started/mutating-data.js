registerDocument("/docs/app/getting-started/mutating-data", {
  ko: `<p><a href="https://react.dev/reference/rsc/server-functions">React Server Functions</a>를 사용하여 Next.js에서 데이터를 mutate할 수 있습니다. 이 페이지는 생성하고 Server Functions를 호출하는 방법을 통해 이동합니다. Next.js-specific 행동 (단일 왕복 응답, 순차적 인 파견, 보안, 배포), 서버 행동 및 뮤테이션을 참조하십시오. <a href="#/docs/app/getting-started/mutating-data#creating-server-functions">↗ create</a> <a href="#/docs/app/getting-started/mutating-data#invoking-server-functions">↗ invoke</a> <a href="#/docs/app/guides/server-actions">↗ 서버 액션과 데이터 변경</a></p>
<h2 id="what-are-server-functions">Server Functions는 무엇입니까?</h2>
<p>서버 기능에는 서버에서 실행되는 비동기 함가져오기니다. 네트워크 요청을 통해 클라이언트에서 호출할 수 있습니다. 이는 왜 비동기이어야 합니다.</p>
<p><code>action</code> 또는 mutation 컨텍스트에서 Server Actions라고도 합니다.</p>
<p>규칙에 의해, 서버 동작은 <a href="https://react.dev/reference/react/startTransition">startTransition</a>과 함께 사용되는 async 함가져오기니다. 이것은 함수가 있을 때 자동으로 발생합니다:</p>
<ul>
<li><code>action</code> prop을 사용하여 <code>&lt;form&gt;</code>에 전달.</li>
<li><code>formAction</code> prop을 사용하여 <code>&lt;button&gt;</code>에 전달.</li>
</ul>
<p>동작이 호출되면 Next.js는 단일 서버 라운드 스트라이프에서 업데이트된 UI와 새로운 데이터를 모두 반환할 수 있습니다.</p>
<p>장면 뒤에, 작업 사용 <code>POST</code> 방법, 그리고이 HTTP 방법은 그들을 부각 할 수 있습니다.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p>Server Functions는 애플리케이션 UI를 통해 직접 POST 요청을 통해 도달 할 수 있습니다. 항상 모든 서버 기능 내부 인증 및 인증 확인. 권장 패턴에 대한 데이터 보안 가이드를 참조하십시오. <a href="#/docs/app/guides/data-security#authentication-and-authorization">↗ Data Security guide</a></p>
</blockquote>
<blockquote>
<p>알아 두기</p>
<p>Server Action은 특정 방식으로 사용되는 Server Function입니다. (서류 제출 및 mutations 처리). Server Function은 더 넓은 용어입니다.</p>
</blockquote>
<h2 id="creating-server-functions">Server Functions 만들기</h2>
<p>Server Function은 <a href="https://react.dev/reference/rsc/use-server">use server</a> 지시어를 사용하여 정의할 수 있습니다. 서버 기능으로 함수를 표시할 수 있는 비동기 함수의 상단에 지시어를 배치할 수 있습니다. 또는 별도의 파일 상단에 해당 파일의 모든 내보내기을 표시할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/actions.ts"'><code>import { auth } from '@/lib/auth'

export async function createPost(formData: FormData) {
  'use server'
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const title = formData.get('title')
  const content = formData.get('content')

  // Mutate data
  // Revalidate cache
}

export async function deletePost(formData: FormData) {
  'use server'
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const id = formData.get('id')

  // Verify the user owns this resource before deleting
  // Mutate data
  // Revalidate cache
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/actions.js"'><code>import { auth } from '@/lib/auth'

export async function createPost(formData) {
  'use server'
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const title = formData.get('title')
  const content = formData.get('content')

  // Mutate data
  // Revalidate cache
}

export async function deletePost(formData) {
  'use server'
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const id = formData.get('id')

  // Verify the user owns this resource before deleting
  // Mutate data
  // Revalidate cache
}</code></pre>
<h3 id="server-components">서버 컴포넌트</h3>
<p>Server Functions는 함수체의 상단에 <code>"use server"</code> 지시어를 추가하여 Server Components에 줄어들 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default function Page() {
  // Server Action
  async function createPost(formData: FormData) {
    'use server'
    // ...
  }

  return &lt;&gt;&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default function Page() {
  // Server Action
  async function createPost(formData) {
    'use server'
    // ...
  }

  return &lt;&gt;&lt;/&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Server Components는 기본적으로 진보적 향상을 지원하며, Server Action을 호출하는 의미는 JavaScript가 아직 로드되지 않았거나 비활성화되지 않은 경우에도 제출됩니다.</p>
</blockquote>
<h3 id="client-components">클라이언트 컴포넌트</h3>
<p>클라이언트 컴포넌트의 Server Functions를 정의 할 수 없습니다. 그러나 <code>"use server"</code> 지시어가 있는 파일에서 <code>"use server"</code> 지시어를 가져올 수 있도록 클라이언트 컴포넌트에 대해 설명할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

export async function createPost() {}</code></pre>
<pre data-lang='tsx title="app/ui/button.tsx"'><code>'use client'

import { createPost } from '@/app/actions'

export function Button() {
  return &lt;button formAction={createPost}&gt;Create&lt;/button&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

export async function createPost() {}</code></pre>
<pre data-lang='jsx title="app/ui/button.js"'><code>'use client'

import { createPost } from '@/app/actions'

export function Button() {
  return &lt;button formAction={createPost}&gt;Create&lt;/button&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>클라이언트 컴포넌트에서 서버 동작을 호출하면 JavaScript가 아직 로드되지 않은 경우 제출을 큐에 제출하고 하이드레이션에 우선적으로 처리됩니다. 하이드레이션 후 브라우저는 양식 제출을 새로 고침하지 않습니다.</p>
</blockquote>
<h3 id="passing-actions-as-props">props로의 Passing 동작</h3>
<p>또한 prop로 Client Component에 작업을 전달할 수 있습니다.</p>
<pre data-lang="jsx"><code>&lt;ClientComponent updateItemAction={updateItem} /&gt;</code></pre>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/client-component.tsx"'><code>'use client'

export default function ClientComponent({
  updateItemAction,
}: {
  updateItemAction: (formData: FormData) =&gt; void
}) {
  return &lt;form action={updateItemAction}&gt;{/* ... */}&lt;/form&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/client-component.js"'><code>'use client'

export default function ClientComponent({ updateItemAction }) {
  return &lt;form action={updateItemAction}&gt;{/* ... */}&lt;/form&gt;
}</code></pre>
<h2 id="invoking-server-functions">Invoking Server Functions</h2>
<p>Server Function을 호출 할 수 있는 두 가지 주요 방법이 있습니다.</p>
<ol>
<li>Server 및 Client 컴포넌트의 <a href="#/docs/app/getting-started/mutating-data#forms">양식</a></li>
<li><a href="#/docs/app/getting-started/mutating-data#event-handlers">Event Handlers</a> and use고객 컴포넌트에 영향을 미치는 영향 <a href="#/docs/app/getting-started/mutating-data#useeffect">↗ useEffect</a></li>
</ol>
<blockquote>
<p>알아 두기</p>
<p>Server Functions는 서버 측 mutations를 위해 디자인됩니다. 클라이언트 파견 및 그들을 한 번에 기다리고 있습니다. 클라이언트에서 순차적 인 파견을 참조하십시오. 병렬 데이터 fetching이 필요한 경우 서버 컴포넌트에 데이터 fetching을 사용하거나 단일 서버 기능 또는 <a href="#/docs/app/guides/backend-for-frontend#manipulating-data">Route Handler</a> 내부의 병렬 작업을 수행하십시오. <a href="#/docs/app/guides/server-actions#sequential-dispatch-on-the-client">↗ 클라이언트의 순차적 인 파견</a> <a href="#/docs/app/getting-started/fetching-data#server-components">↗ data fetching</a></p>
</blockquote>
<h3 id="forms">양식</h3>
<p>React는 HTML <a href="https://react.dev/reference/react-dom/components/form">&lt;form&gt;</a> 요소를 확장하여 HTML <code>action</code> prop과 연동할 수 있는 Server Function을 허용한다.</p>
<p>양식에 넣을 때, 함수는 <a href="https://developer.mozilla.org/docs/Web/API/FormData/FormData">FormData</a> 객체를 자동으로 받습니다. 기본 <code>FormData</code> 메소드를 사용하여 데이터를 추출할 수 있습니다. <a href="https://developer.mozilla.org/en-US/docs/Web/API/FormData#instance_methods">↗ FormData methods</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/form.tsx"'><code>import { createPost } from '@/app/actions'

export function Form() {
  return (
    &lt;form action={createPost}&gt;
      &lt;input type="text" name="title" /&gt;
      &lt;input type="text" name="content" /&gt;
      &lt;button type="submit"&gt;Create&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { auth } from '@/lib/auth'

export async function createPost(formData: FormData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const title = formData.get('title')
  const content = formData.get('content')

  // Mutate data
  // Revalidate cache
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/form.js"'><code>import { createPost } from '@/app/actions'

export function Form() {
  return (
    &lt;form action={createPost}&gt;
      &lt;input type="text" name="title" /&gt;
      &lt;input type="text" name="content" /&gt;
      &lt;button type="submit"&gt;Create&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { auth } from '@/lib/auth'

export async function createPost(formData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const title = formData.get('title')
  const content = formData.get('content')

  // Mutate data
  // Revalidate cache
}</code></pre>
<h3 id="event-handlers">Event Handlers</h3>
<p><code>onClick</code>과 같은 이벤트 핸들러를 이용하여 클라이언트 컴포넌트에서 Server Function을 호출할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/like-button.tsx"'><code>'use client'

import { incrementLike } from './actions'
import { useState } from 'react'

export default function LikeButton({ initialLikes }: { initialLikes: number }) {
  const [likes, setLikes] = useState(initialLikes)

  return (
    &lt;&gt;
      &lt;p&gt;Total Likes: {likes}&lt;/p&gt;
      &lt;button
        onClick={async () =&gt; {
          const updatedLikes = await incrementLike()
          setLikes(updatedLikes)
        }}
      &gt;
        Like
      &lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/like-button.js"'><code>'use client'

import { incrementLike } from './actions'
import { useState } from 'react'

export default function LikeButton({ initialLikes }) {
  const [likes, setLikes] = useState(initialLikes)

  return (
    &lt;&gt;
      &lt;p&gt;Total Likes: {likes}&lt;/p&gt;
      &lt;button
        onClick={async () =&gt; {
          const updatedLikes = await incrementLike()
          setLikes(updatedLikes)
        }}
      &gt;
        Like
      &lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<h2 id="examples">예제</h2>
<h3 id="showing-a-pending-state">보류 상태</h3>
<p>Server Function을 실행하는 동안 React의 <a href="https://react.dev/reference/react/useActionState">useActionState</a> Hook을 사용하여 로딩 표시기를 표시할 수 있습니다. 이 후크는 <code>pending</code> boolean을 반환합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/button.tsx"'><code>'use client'

import { useActionState, startTransition } from 'react'
import { createPost } from '@/app/actions'
import { LoadingSpinner } from '@/app/ui/loading-spinner'

export function Button() {
  const [state, action, pending] = useActionState(createPost, false)

  return (
    &lt;button onClick={() =&gt; startTransition(action)}&gt;
      {pending ? &lt;LoadingSpinner /&gt; : 'Create Post'}
    &lt;/button&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/button.js"'><code>'use client'

import { useActionState, startTransition } from 'react'
import { createPost } from '@/app/actions'
import { LoadingSpinner } from '@/app/ui/loading-spinner'

export function Button() {
  const [state, action, pending] = useActionState(createPost, false)

  return (
    &lt;button onClick={() =&gt; startTransition(action)}&gt;
      {pending ? &lt;LoadingSpinner /&gt; : 'Create Post'}
    &lt;/button&gt;
  )
}</code></pre>
<p>건물 대화형 앱 가이드를 참조하여 응답된 상호 작용을 통해, 보류 피드백, 낙관적인 UI, 전환 및 오류 처리. <a href="#/docs/app/guides/interactive-apps">↗ 상호작용하는 앱 만들기</a></p>
<blockquote>
<p>알아 두기</p>
<p>experimental <a href="#/docs/app/guides/offline-support">useOffline</a> config를 활성화한 상태에서, 네트워크가 반환될 때 연결 드롭이 종료되고 완료된 Server Action이 중단됩니다.</p>
</blockquote>
<h3 id="refresh-data">새로 고침된 데이터</h3>
<p>뮤테이션 후, 최신 데이터를 표시하기 위해 현재 페이지를 <a href="#/docs/app/api-reference/functions/refresh">새로 고침</a> 할 수 있습니다. Server Action의 다음 / 캐시에서 새로 고침 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/actions.ts"'><code>'use server'

import { auth } from '@/lib/auth'
import { refresh } from 'next/cache'

export async function updatePost(formData: FormData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  // Mutate data
  // ...

  refresh()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/actions.js"'><code>'use server'

import { auth } from '@/lib/auth'
import { refresh } from 'next/cache'

export async function updatePost(formData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  // Mutate data
  // ...

  refresh()
}</code></pre>
<p>이 클라이언트 라우터를 새로 고침, UI가 최신 상태를 반영합니다. <code>refresh()</code> 기능은 태그 데이터를 다시 유효하지 않습니다. 태그 데이터를 다시 유효하게하려면 <a href="#/docs/app/api-reference/functions/updateTag">updateTag</a> 또는 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>을 대신 사용하십시오.</p>
<h3 id="revalidate-data">Revalidate 데이터</h3>
<p>mutation을 수행 한 후, Next.js 캐시를 다시 유효하게하고 서버 기능 내에서 <a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a> 또는 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>를 호출하여 업데이트 된 데이터를 표시 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/actions.ts"'><code>import { auth } from '@/lib/auth'
import { revalidatePath } from 'next/cache'

export async function createPost(formData: FormData) {
  'use server'
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  // Mutate data
  // ...

  revalidatePath('/posts')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/actions.js"'><code>import { auth } from '@/lib/auth'
import { revalidatePath } from 'next/cache'

export async function createPost(formData) {
  'use server'
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  // Mutate data
  // ...
  revalidatePath('/posts')
}</code></pre>
<h3 id="redirect-after-a-mutation">뮤테이션 후 다시</h3>
<p><a href="#/docs/app/api-reference/functions/redirect">redirect</a>을 뮤테이션 후 다른 페이지로 사용자를 원할 수 있습니다. 서버 기능 내에서 <code>redirect</code>를 호출하여 이것을 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/actions.ts"'><code>'use server'

import { auth } from '@/lib/auth'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createPost(formData: FormData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  // Mutate data
  // ...

  revalidatePath('/posts')
  redirect('/posts')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/actions.js"'><code>'use server'

import { auth } from '@/lib/auth'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createPost(formData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  // Mutate data
  // ...

  revalidatePath('/posts')
  redirect('/posts')
}</code></pre>
<p><code>redirect</code> 호출은 프레임워크를 처리 한 제어 흐름 예외를 던졌습니다. 실행되지 않은 후 모든 코드가 없습니다. 신선한 데이터가 필요하면 <a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a> 또는 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>를 호출합니다. <a href="#/docs/app/api-reference/functions/redirect#behavior">↗ throws</a></p>
<h3 id="cookies">Cookies</h3>
<p>쿠키 API를 사용하여 Server Action 내부의 쿠키를 제거하고 설정하고 삭제할 수 있습니다. <a href="#/docs/app/api-reference/functions/cookies">↗ cookies</a></p>
<p>Server Action에 쿠키를 설정하거나 삭제할 때, Next.js는 현재 페이지와 서버의 레이아웃을 다시 렌더링하므로 UI는 새로운 쿠키 값을 반영합니다. <a href="#/docs/app/api-reference/functions/cookies#understanding-cookie-behavior-in-server-functions">↗ set or delete</a></p>
<blockquote>
<p>알아 두기</p>
<p>서버 업데이트는 현재 React 트리에 적용되며, 재 렌더링, 설치 또는 불필요한 컴포넌트가 필요합니다. 클라이언트 상태는 재 렌더링된 컴포넌트에 보존되며, 의존이 변경된 경우 다시 실행할 수 있습니다.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { cookies } from 'next/headers'

export async function exampleAction() {
  const cookieStore = await cookies()

  // Get cookie
  cookieStore.get('name')?.value

  // Set cookie
  cookieStore.set('name', 'Delba')

  // Delete cookie
  cookieStore.delete('name')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { cookies } from 'next/headers'

export async function exampleAction() {
  // Get cookie
  const cookieStore = await cookies()

  // Get cookie
  cookieStore.get('name')?.value

  // Set cookie
  cookieStore.set('name', 'Delba')

  // Delete cookie
  cookieStore.delete('name')
}</code></pre>
<h3 id="useeffect">useEffect</h3>
<p>React <a href="https://react.dev/reference/react/useEffect">useEffect</a> Hook을 사용하여 컴포넌트 마운트 또는 의존도가 변경될 때 Server Action을 호출할 수 있습니다. 글로벌 이벤트에 따라 mutations에 유용하거나 자동으로 트리거해야 합니다. 예를 들어, 앱 단축키 용 <code>onKeyDown</code>, 무한 스크롤 용 교차 관찰자 후크, 또는 컴포넌트가 볼 수 있도록 마운트를 업데이트 할 때 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/view-count.tsx"'><code>'use client'

import { incrementViews } from './actions'
import { useState, useEffect, useTransition } from 'react'

export default function ViewCount({ initialViews }: { initialViews: number }) {
  const [views, setViews] = useState(initialViews)
  const [isPending, startTransition] = useTransition()

  useEffect(() =&gt; {
    startTransition(async () =&gt; {
      const updatedViews = await incrementViews()
      setViews(updatedViews)
    })
  }, [])

  // You can use \`isPending\` to give users feedback
  return &lt;p&gt;Total Views: {views}&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/view-count.js"'><code>'use client'

import { incrementViews } from './actions'
import { useState, useEffect, useTransition } from 'react'

export default function ViewCount({ initialViews }) {
  const [views, setViews] = useState(initialViews)
  const [isPending, startTransition] = useTransition()

  useEffect(() =&gt; {
    startTransition(async () =&gt; {
      const updatedViews = await incrementViews()
      setViews(updatedViews)
    })
  }, [])

  // You can use \`isPending\` to give users feedback
  return &lt;p&gt;Total Views: {views}&lt;/p&gt;
}</code></pre>
<h2 id="next-steps">다음 단계</h2>
<p>Server Actions와 APIs에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/guides/server-actions">Server Actions</a>: Server Actions는 단일 왕복 응답 모델, 순차적 인 파견, 보안 및 캐싱 통합을 포함하여 Next.js에서 어떻게 작동합니까?</li>
<li><a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a>: revalidatePath 함수의 API 참조.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>: revalidateTag 함수의 API 참조.</li>
<li>리디렉션: 리디렉션 함수의 API 참조. <a href="#/docs/app/api-reference/functions/redirect">↗ redirect</a></li>
</ul>
`,
  en: `<p>You can mutate data in Next.js using <a href="https://react.dev/reference/rsc/server-functions">React Server Functions</a>. This page will go through how you can <a href="#/docs/app/getting-started/mutating-data#creating-server-functions">create</a> and <a href="#/docs/app/getting-started/mutating-data#invoking-server-functions">invoke</a> Server Functions. For Next.js-specific behaviors (single-roundtrip response, sequential dispatch, security, deployment), see <a href="#/docs/app/guides/server-actions">Server Actions and Mutations</a>.</p>
<h2 id="what-are-server-functions">What are Server Functions?</h2>
<p>A <strong>Server Function</strong> is an asynchronous function that runs on the server. You can call them from the client through a network request, which is why they must be asynchronous.</p>
<p>In an <code>action</code> or mutation context, they are also called <strong>Server Actions</strong>.</p>
<p>By convention, a Server Action is an async function used with <a href="https://react.dev/reference/react/startTransition"><code>startTransition</code></a>. This happens automatically when the function is:</p>
<ul>
<li>Passed to a <code>&lt;form&gt;</code> using the <code>action</code> prop.</li>
<li>Passed to a <code>&lt;button&gt;</code> using the <code>formAction</code> prop.</li>
</ul>
<p>When an action is invoked, Next.js can return both the updated UI and new data in a single server roundtrip.</p>
<p>Behind the scenes, actions use the <code>POST</code> method, and only this HTTP method can invoke them.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p>Server Functions are reachable via direct POST requests, not just through your application's UI. Always verify authentication and authorization inside every Server Function. See the <a href="#/docs/app/guides/data-security#authentication-and-authorization">Data Security guide</a> for recommended patterns.</p>
</blockquote>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>A Server Action is a Server Function used in a specific way (for handling form submissions and mutations). Server Function is the broader term.</p>
</blockquote>
<h2 id="creating-server-functions">Creating Server Functions</h2>
<p>A Server Function can be defined by using the <a href="https://react.dev/reference/rsc/use-server"><code>use server</code></a> directive. You can place the directive at the top of an <strong>asynchronous</strong> function to mark the function as a Server Function, or at the top of a separate file to mark all exports of that file.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/actions.ts"'><code>import { auth } from '@/lib/auth'

export async function createPost(formData: FormData) {
  'use server'
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const title = formData.get('title')
  const content = formData.get('content')

  // Mutate data
  // Revalidate cache
}

export async function deletePost(formData: FormData) {
  'use server'
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const id = formData.get('id')

  // Verify the user owns this resource before deleting
  // Mutate data
  // Revalidate cache
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/actions.js"'><code>import { auth } from '@/lib/auth'

export async function createPost(formData) {
  'use server'
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const title = formData.get('title')
  const content = formData.get('content')

  // Mutate data
  // Revalidate cache
}

export async function deletePost(formData) {
  'use server'
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const id = formData.get('id')

  // Verify the user owns this resource before deleting
  // Mutate data
  // Revalidate cache
}</code></pre>
<h3 id="server-components">Server Components</h3>
<p>Server Functions can be inlined in Server Components by adding the <code>"use server"</code> directive to the top of the function body:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default function Page() {
  // Server Action
  async function createPost(formData: FormData) {
    'use server'
    // ...
  }

  return &lt;&gt;&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default function Page() {
  // Server Action
  async function createPost(formData) {
    'use server'
    // ...
  }

  return &lt;&gt;&lt;/&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Server Components support progressive enhancement by default, meaning forms that call Server Actions will be submitted even if JavaScript hasn't loaded yet or is disabled.</p>
</blockquote>
<h3 id="client-components">Client Components</h3>
<p>It's not possible to define Server Functions in Client Components. However, you can invoke them in Client Components by importing them from a file that has the <code>"use server"</code> directive at the top of it:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

export async function createPost() {}</code></pre>
<pre data-lang='tsx title="app/ui/button.tsx"'><code>'use client'

import { createPost } from '@/app/actions'

export function Button() {
  return &lt;button formAction={createPost}&gt;Create&lt;/button&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

export async function createPost() {}</code></pre>
<pre data-lang='jsx title="app/ui/button.js"'><code>'use client'

import { createPost } from '@/app/actions'

export function Button() {
  return &lt;button formAction={createPost}&gt;Create&lt;/button&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>In Client Components, forms invoking Server Actions will queue submissions if JavaScript isn't loaded yet, and will be prioritized for hydration. After hydration, the browser does not refresh on form submission.</p>
</blockquote>
<h3 id="passing-actions-as-props">Passing actions as props</h3>
<p>You can also pass an action to a Client Component as a prop:</p>
<pre data-lang="jsx"><code>&lt;ClientComponent updateItemAction={updateItem} /&gt;</code></pre>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/client-component.tsx"'><code>'use client'

export default function ClientComponent({
  updateItemAction,
}: {
  updateItemAction: (formData: FormData) =&gt; void
}) {
  return &lt;form action={updateItemAction}&gt;{/* ... */}&lt;/form&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/client-component.js"'><code>'use client'

export default function ClientComponent({ updateItemAction }) {
  return &lt;form action={updateItemAction}&gt;{/* ... */}&lt;/form&gt;
}</code></pre>
<h2 id="invoking-server-functions">Invoking Server Functions</h2>
<p>There are two main ways you can invoke a Server Function:</p>
<ol>
<li><a href="#/docs/app/getting-started/mutating-data#forms">Forms</a> in Server and Client Components</li>
<li><a href="#/docs/app/getting-started/mutating-data#event-handlers">Event Handlers</a> and <a href="#/docs/app/getting-started/mutating-data#useeffect">useEffect</a> in Client Components</li>
</ol>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Server Functions are designed for server-side mutations. The client dispatches and awaits them one at a time. See <a href="#/docs/app/guides/server-actions#sequential-dispatch-on-the-client">Sequential dispatch on the client</a>. If you need parallel data fetching, use <a href="#/docs/app/getting-started/fetching-data#server-components">data fetching</a> in Server Components, or perform parallel work inside a single Server Function or <a href="#/docs/app/guides/backend-for-frontend#manipulating-data">Route Handler</a>.</p>
</blockquote>
<h3 id="forms">Forms</h3>
<p>React extends the HTML <a href="https://react.dev/reference/react-dom/components/form"><code>&lt;form&gt;</code></a> element to allow a Server Function to be invoked with the HTML <code>action</code> prop.</p>
<p>When invoked in a form, the function automatically receives the <a href="https://developer.mozilla.org/docs/Web/API/FormData/FormData"><code>FormData</code></a> object. You can extract the data using the native <a href="https://developer.mozilla.org/en-US/docs/Web/API/FormData#instance_methods"><code>FormData</code> methods</a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/form.tsx"'><code>import { createPost } from '@/app/actions'

export function Form() {
  return (
    &lt;form action={createPost}&gt;
      &lt;input type="text" name="title" /&gt;
      &lt;input type="text" name="content" /&gt;
      &lt;button type="submit"&gt;Create&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { auth } from '@/lib/auth'

export async function createPost(formData: FormData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const title = formData.get('title')
  const content = formData.get('content')

  // Mutate data
  // Revalidate cache
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/form.js"'><code>import { createPost } from '@/app/actions'

export function Form() {
  return (
    &lt;form action={createPost}&gt;
      &lt;input type="text" name="title" /&gt;
      &lt;input type="text" name="content" /&gt;
      &lt;button type="submit"&gt;Create&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { auth } from '@/lib/auth'

export async function createPost(formData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const title = formData.get('title')
  const content = formData.get('content')

  // Mutate data
  // Revalidate cache
}</code></pre>
<h3 id="event-handlers">Event Handlers</h3>
<p>You can invoke a Server Function in a Client Component by using event handlers such as <code>onClick</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/like-button.tsx"'><code>'use client'

import { incrementLike } from './actions'
import { useState } from 'react'

export default function LikeButton({ initialLikes }: { initialLikes: number }) {
  const [likes, setLikes] = useState(initialLikes)

  return (
    &lt;&gt;
      &lt;p&gt;Total Likes: {likes}&lt;/p&gt;
      &lt;button
        onClick={async () =&gt; {
          const updatedLikes = await incrementLike()
          setLikes(updatedLikes)
        }}
      &gt;
        Like
      &lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/like-button.js"'><code>'use client'

import { incrementLike } from './actions'
import { useState } from 'react'

export default function LikeButton({ initialLikes }) {
  const [likes, setLikes] = useState(initialLikes)

  return (
    &lt;&gt;
      &lt;p&gt;Total Likes: {likes}&lt;/p&gt;
      &lt;button
        onClick={async () =&gt; {
          const updatedLikes = await incrementLike()
          setLikes(updatedLikes)
        }}
      &gt;
        Like
      &lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<h2 id="examples">Examples</h2>
<h3 id="showing-a-pending-state">Showing a pending state</h3>
<p>While executing a Server Function, you can show a loading indicator with React's <a href="https://react.dev/reference/react/useActionState"><code>useActionState</code></a> hook. This hook returns a <code>pending</code> boolean:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/button.tsx"'><code>'use client'

import { useActionState, startTransition } from 'react'
import { createPost } from '@/app/actions'
import { LoadingSpinner } from '@/app/ui/loading-spinner'

export function Button() {
  const [state, action, pending] = useActionState(createPost, false)

  return (
    &lt;button onClick={() =&gt; startTransition(action)}&gt;
      {pending ? &lt;LoadingSpinner /&gt; : 'Create Post'}
    &lt;/button&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/button.js"'><code>'use client'

import { useActionState, startTransition } from 'react'
import { createPost } from '@/app/actions'
import { LoadingSpinner } from '@/app/ui/loading-spinner'

export function Button() {
  const [state, action, pending] = useActionState(createPost, false)

  return (
    &lt;button onClick={() =&gt; startTransition(action)}&gt;
      {pending ? &lt;LoadingSpinner /&gt; : 'Create Post'}
    &lt;/button&gt;
  )
}</code></pre>
<p>See the <a href="#/docs/app/guides/interactive-apps">Building interactive apps</a> guide for a deeper walkthrough of responsive interactions, including pending feedback, optimistic UI, transitions, and error handling.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>With the <strong>experimental</strong> <a href="#/docs/app/guides/offline-support"><code>useOffline</code></a> config enabled, a Server Action interrupted by a connectivity drop stays pending and completes when the network returns.</p>
</blockquote>
<h3 id="refresh-data">Refresh data</h3>
<p>After a mutation, you may want to refresh the current page to show the latest data. You can do this by calling <a href="#/docs/app/api-reference/functions/refresh"><code>refresh</code></a> from <code>next/cache</code> in a Server Action:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/actions.ts"'><code>'use server'

import { auth } from '@/lib/auth'
import { refresh } from 'next/cache'

export async function updatePost(formData: FormData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  // Mutate data
  // ...

  refresh()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/actions.js"'><code>'use server'

import { auth } from '@/lib/auth'
import { refresh } from 'next/cache'

export async function updatePost(formData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  // Mutate data
  // ...

  refresh()
}</code></pre>
<p>This refreshes the client router, ensuring the UI reflects the latest state. The <code>refresh()</code> function does not revalidate tagged data. To revalidate tagged data, use <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a> or <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a> instead.</p>
<h3 id="revalidate-data">Revalidate data</h3>
<p>After performing a mutation, you can revalidate the Next.js cache and show the updated data by calling <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a> or <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a> within the Server Function:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/actions.ts"'><code>import { auth } from '@/lib/auth'
import { revalidatePath } from 'next/cache'

export async function createPost(formData: FormData) {
  'use server'
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  // Mutate data
  // ...

  revalidatePath('/posts')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/actions.js"'><code>import { auth } from '@/lib/auth'
import { revalidatePath } from 'next/cache'

export async function createPost(formData) {
  'use server'
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  // Mutate data
  // ...
  revalidatePath('/posts')
}</code></pre>
<h3 id="redirect-after-a-mutation">Redirect after a mutation</h3>
<p>You may want to redirect the user to a different page after a mutation. You can do this by calling <a href="#/docs/app/api-reference/functions/redirect"><code>redirect</code></a> within the Server Function.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/actions.ts"'><code>'use server'

import { auth } from '@/lib/auth'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createPost(formData: FormData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  // Mutate data
  // ...

  revalidatePath('/posts')
  redirect('/posts')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/actions.js"'><code>'use server'

import { auth } from '@/lib/auth'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createPost(formData) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  // Mutate data
  // ...

  revalidatePath('/posts')
  redirect('/posts')
}</code></pre>
<p>Calling <code>redirect</code> <a href="#/docs/app/api-reference/functions/redirect#behavior">throws</a> a framework handled control-flow exception. Any code after it won't execute. If you need fresh data, call <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a> or <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a> beforehand.</p>
<h3 id="cookies">Cookies</h3>
<p>You can <code>get</code>, <code>set</code>, and <code>delete</code> cookies inside a Server Action using the <a href="#/docs/app/api-reference/functions/cookies"><code>cookies</code></a> API.</p>
<p>When you <a href="#/docs/app/api-reference/functions/cookies#understanding-cookie-behavior-in-server-functions">set or delete</a> a cookie in a Server Action, Next.js re-renders the current page and its layouts on the server so the <strong>UI reflects the new cookie value</strong>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The server update applies to the current React tree, re-rendering, mounting, or unmounting components, as needed. Client state is preserved for re-rendered components, and effects re-run if their dependencies changed.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { cookies } from 'next/headers'

export async function exampleAction() {
  const cookieStore = await cookies()

  // Get cookie
  cookieStore.get('name')?.value

  // Set cookie
  cookieStore.set('name', 'Delba')

  // Delete cookie
  cookieStore.delete('name')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { cookies } from 'next/headers'

export async function exampleAction() {
  // Get cookie
  const cookieStore = await cookies()

  // Get cookie
  cookieStore.get('name')?.value

  // Set cookie
  cookieStore.set('name', 'Delba')

  // Delete cookie
  cookieStore.delete('name')
}</code></pre>
<h3 id="useeffect">useEffect</h3>
<p>You can use the React <a href="https://react.dev/reference/react/useEffect"><code>useEffect</code></a> hook to invoke a Server Action when the component mounts or a dependency changes. This is useful for mutations that depend on global events or need to be triggered automatically. For example, <code>onKeyDown</code> for app shortcuts, an intersection observer hook for infinite scrolling, or when the component mounts to update a view count:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/view-count.tsx"'><code>'use client'

import { incrementViews } from './actions'
import { useState, useEffect, useTransition } from 'react'

export default function ViewCount({ initialViews }: { initialViews: number }) {
  const [views, setViews] = useState(initialViews)
  const [isPending, startTransition] = useTransition()

  useEffect(() =&gt; {
    startTransition(async () =&gt; {
      const updatedViews = await incrementViews()
      setViews(updatedViews)
    })
  }, [])

  // You can use \`isPending\` to give users feedback
  return &lt;p&gt;Total Views: {views}&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/view-count.js"'><code>'use client'

import { incrementViews } from './actions'
import { useState, useEffect, useTransition } from 'react'

export default function ViewCount({ initialViews }) {
  const [views, setViews] = useState(initialViews)
  const [isPending, startTransition] = useTransition()

  useEffect(() =&gt; {
    startTransition(async () =&gt; {
      const updatedViews = await incrementViews()
      setViews(updatedViews)
    })
  }, [])

  // You can use \`isPending\` to give users feedback
  return &lt;p&gt;Total Views: {views}&lt;/p&gt;
}</code></pre>
<h2 id="next-steps">Next steps</h2>
<p>Learn more about Server Actions and the APIs mentioned in this page.</p>
<ul>
<li><a href="#/docs/app/guides/server-actions">Server Actions</a>: How Server Actions work in Next.js, including the single-roundtrip response model, sequential dispatch, security, and caching integration.</li>
<li><a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a>: API Reference for the revalidatePath function.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>: API Reference for the revalidateTag function.</li>
<li><a href="#/docs/app/api-reference/functions/redirect">redirect</a>: API Reference for the redirect function.</li>
</ul>
`
})
