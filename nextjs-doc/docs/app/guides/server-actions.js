registerDocument("/docs/app/guides/server-actions", {
  ko: `<p>Server Action은 React의 동작 메커니즘을 통해 <a href="https://react.dev/reference/rsc/server-functions">React Server Function</a>이 <code>&lt;form action&gt;</code>, <code>&lt;button formAction&gt;</code> 또는 클라이언트 측 전환과 같이 호출됩니다.</p>
<p><a href="#/docs/app/api-reference/directives/use-server">'use server'</a> 지시어를 추가해서 하나씩 작성한 후, 양식에서 작성하거나 <code>startTransition</code>에 감싸인 이벤트 핸들러 또는 <code>useEffect</code>로 변환합니다. 생성 및 부동 서버 기능의 기본을 위해서는, 데이터와 양식 가이드를 참조하세요. <a href="#/docs/app/getting-started/mutating-data">↗ Mutating data</a> <a href="#/docs/app/guides/forms">↗ Forms guide</a></p>
<p>이 페이지는 Next.js에 특정 서버 행동의 부분을 다룹니다. 그들은 일반적으로 mutations에지도를, 응답이 반환된 자료와 재 렌더링 UI를 모두 수행하는 방법, 클라이언트가 어떻게 파견, 보안 경계 프레임워크의 시행, 및 구성을 사용할 수 있습니다.</p>
<h2 id="sequential-dispatch-on-the-client">클라이언트의 순차적 인 파견</h2>
<p>Next.js는 서버 작업이 클라이언트 당 한 번에 한 번에 파견합니다. 사용자가 빠른 성공에 세 가지 작업을 트리거하면, 두 번째는 첫 번째를 마무리하고, 세 번째는 두 번째를 기다립니다. 이 서버 트리는 생성 된 작업 결과와 일관성을 유지.</p>
<p>결과: <code>Promise.all</code>에서 클라이언트에서 Server Action을 병렬화하지 마십시오. 병렬 작업을 필요로 하는 경우, 단일 서버 동작 내부에서, 서버 컴포넌트에서 평행으로 fetch, 또는 비 역적 요청에 대한 <a href="#/docs/app/guides/backend-for-frontend#manipulating-data">Route Handler</a>를 사용합니다. <a href="#/docs/app/getting-started/fetching-data#server-components">↗ Server Component</a></p>
<blockquote>
<p>알아 두기</p>
<p>이것은 일반적으로 서버 기능의 클라이언트 파견자의 재산입니다. 서버는 서버 동작을 큐하지 않습니다. 각 것은 도착으로 자신의 요청에 실행하고, 어떤 async 함수를 할 수 있습니다.</p>
</blockquote>
<h2 id="a-single-response-carries-data-and-ui">단일 응답은 데이터와 UI를 운반합니다.</h2>
<p>Server Action이 즉각적인 재검증을 유발할 때 Next.js는 하나의 HTTP 요청에서 작업을 수행합니다. 동작을 실행하고, 현재 경로 서버 측을 다시 렌더링합니다. 뒤가 같은 비행 스트림에서 두 조각을 포함 한 응답:</p>
<ul>
<li><code>useActionState</code> 또는 클라이언트의 기다린 약속에 의해 소비되는 액션의 반환 값.</li>
<li>현재 경로에 새로 렌더링 된 <a href="#/docs/app/glossary#rsc-payload">RSC Payload</a>, 클라이언트는 묘목 항법으로 커밋.</li>
</ul>
<p>애플리케이션 코드는 현재 페이지에 업데이트 된 UI를 볼 수 있도록 후속 작업을 fetch가 필요하지 않습니다.</p>
<p>재 렌더링은 동작이 이러한 점에서 동일 응답에 포함됩니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/updateTag">updateTag</a> 또는 <a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a>를 즉시 캐시 된 데이터를 호출합니다.</li>
<li>만료된 프로파일을 가진 <a href="#/docs/app/api-reference/functions/revalidateTag#client-cache-behavior">revalidateTag</a>를 호출합니다: 0, { 만료: 0 }.</li>
<li>현재 경로 RSC Payload를 refetch하기 위해 <a href="#/docs/app/api-reference/functions/refresh">refresh</a>을 호출합니다.</li>
<li><a href="#/docs/app/api-reference/functions/cookies#understanding-cookie-behavior-in-server-functions">cookies()</a>을 통해 쿠키를 저장합니다. 쿠키를 자동으로 재 렌더링하여 UI가 새로운 가치를 반영합니다.</li>
<li><a href="#/docs/app/api-reference/functions/redirect">redirect</a> 통화. 응답은 라우터를 탐색하고 목적지의 RSC Payload를 스트리밍합니다.</li>
</ul>
<pre data-lang='ts title="app/posts/actions.ts"'><code>'use server'

import { revalidatePath } from 'next/cache'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

export async function createPost(formData: FormData) {
  const session = await auth()
  if (!session?.user) throw new Error('Unauthorized')

  await db.post.create({
    data: {
      title: String(formData.get('title')),
      authorId: session.user.id,
    },
  })

  revalidatePath('/posts')
}</code></pre>
<p>의문, 캐시 유효성, 페이지는 모두 하나의 왕복에 완료. <a href="#/docs/app/api-reference/functions/redirect#behavior">redirect</a>은 제어 흐름 예외를 던져, 실행되지 않은 후 모든 코드. 대상이 신선한 데이터를 필요로 하는 경우 <code>redirect</code> 이전의 재부동 통화를 배치합니다.</p>
<p><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a> 은 stale-while-revalidate 프로파일을 가진 예외입니다. 그것은 배경을 위한 태그를 새로고 표시하고 활동 응답에 있는 재 렌더링을 포함하지 않습니다. 페이지는 나중에 다시 변경을 반영합니다. 위의 아무도는 반환 값 만 운반하고, 현재 경로는 렌더링되지 않습니다.</p>
<h2 id="security">보안</h2>
<p>Server Action은 POST 요청으로 실행됩니다. 빌드 시간에서 <code>'use server'</code> 지시어는 클라이언트 번들을 대신하여 컴파일러가 서버로 돌아가는 것을 참고하기 위해 클라이언트 번들을 묶는 것을 말한다. 서버에서 구현된 경로는 동일 POST를 보낼 수 있는 사람에게 도달할 수 있습니다. 모든 행동을 위탁하지 않는 입장점으로 취급합니다.</p>
<p>Next.js는 몇 가지 프레임워크 레벨 보호를 적용합니다.</p>
<ul>
<li>CSRF 검사. 요청의 <code>Origin</code>는 <code>Host</code> (또는 <code>X-Forwarded-Host</code>)와 비교됩니다. Mismatches는 거부됩니다. 프록시 또는 CDN 도메인에 대한 <a href="#/docs/app/api-reference/config/next-config-js/serverActions#allowedorigins">experimental.serverActions.allowedOrigins</a> 구성.</li>
<li>Body size limit. Action 요청은 기본적으로 1MB에 캡핑됩니다. 더 큰 페이로드를 수용 할 때 <a href="#/docs/app/api-reference/config/next-config-js/serverActions#bodysizelimit">experimental.serverActions.bodySizeLimit</a>을 구성하십시오.</li>
<li>암호화된 행동 ID 및 죽은 코드 제거. Action reference는 빌드 시간에 암호화되며 사용하지 않는 Server Functions는 클라이언트 번들에서 스트립되어 있으므로 공개 엔드포인트가 없습니다. 내장된 Server Actions 보안 기능을 참조하십시오. <a href="#/docs/app/guides/data-security#built-in-server-actions-security-features">↗ Built-in Server Actions security features</a></li>
<li>폐쇄 변수 암호화. inline action에 의해 캡처 된 변수는 클라이언트로 전송되기 전에 암호화됩니다. 멀티 인서트 및 자체 호스팅 배포를 위해 <code>NEXT_SERVER_ACTIONS_ENCRYPTION_KEY</code>을 인스턴스 전체에 걸쳐 공유하는 안정적인 키로 설정합니다. <a href="#/docs/app/guides/data-security#closures-and-encryption">폐쇄 및 암호화</a>를 참조하십시오.</li>
</ul>
<p>Framework 보호는 애플리케이션 레벨 검사에 대 한 대 한 대용 하지 않습니다. 각 작업에서:</p>
<ul>
<li>인증 및 승인. 렌더링 (정확한 페이지에 양식을 렌더링)는 UI를 통해 이동하지 않고 요청이 전송 될 수 있기 때문에 보안 경계가 아닙니다.</li>
<li>입력을 유효성 검사합니다. <code>FormData</code>, 쿼리 매개 변수 및 헤더를 무수히 처리하십시오.</li>
<li>Constrain 반환 값. 작업 반환은 클라이언트에 serialized. UI 렌더링, 아니 raw 데이터베이스 레코드를 입력.</li>
</ul>
<p>Data Access Layer, Return-value tainting, rate limiting을 포함한 End-to-end 패턴을 위해 Data Security Guide를 참조하십시오. <a href="#/docs/app/guides/data-security#mutating-data">↗ Data Security guide</a></p>
<p>삭제와 같은 파괴적인 작업은 더 강한 취급을 보장 할 수 있습니다, 높은 세션 체크 또는 재 긴급 상황, 그리고 그 체크가 놓을 때 큰 실패.</p>
<pre data-lang='ts highlight={6,7,8} title="app/posts/actions.ts"'><code>'use server'

import { auth } from '@/lib/auth'

export async function deletePost(postId: string) {
  const session = await auth()
  if (!session?.user) throw new Error('Unauthorized')
  if (!(await canDelete(session.user, postId))) throw new Error('Forbidden')

  await db.post.delete({ where: { id: postId } })
}</code></pre>
<p>실험 <a href="#/docs/app/api-reference/config/next-config-js/authInterrupts">authInterrupts</a> 플래그를 활성화하면 <a href="#/docs/app/api-reference/functions/unauthorized">unauthorized()</a>와 <a href="#/docs/app/api-reference/functions/forbidden">forbidden()</a>를 <code>next/navigation</code>로 버려야 합니다. Next.js는 해당 <code>unauthorized.tsx</code> / <code>forbidden.tsx</code> UI 세그먼트를 자동으로 렌더링합니다.</p>
<p>예를 들어, 클라이언트는 합법적으로 행동하는 항목을 서버에게 알려줍니다. 그러나 행의 내용이나 소유권을 제공하지 않습니다. 참고(일반 ID)를 사용하여 사용자의 변경과 세션을 사용하여 신뢰할 수 있는 소스에서 다시 읽습니다. Schema validation (zod 또는 이와 유사한)는 입력의 모양을 검사합니다. 잘 형성된 <code>Item</code> 객체는 여전히 콜러가 소유하지 않는 행을 참조할 수 있습니다.</p>
<pre data-lang='ts title="app/items/actions.ts"'><code>'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

// Unsafe: no auth, no ownership check. The whole item, including its id, comes
// from the client, so anyone who can POST here can mark any item complete.
export async function completeItemUnsafe(item: Item) {
  await db.item.update({ where: { id: item.id }, data: { completed: true } })
}

// Safe: take only the change, derive identity from the session, look up by ownership.
export async function completeItem(itemId: string) {
  const session = await auth()
  if (!session?.user) return

  const item = await db.item.findFirst({
    where: { id: itemId, ownerId: session.user.id },
  })
  if (!item) return

  await db.item.update({ where: { id: item.id }, data: { completed: true } })
}</code></pre>
<h2 id="choosing-a-cache-update">캐시 업데이트를 선택</h2>
<p>데이터의 mutating 후, 주문된 재발효는 서버 캐시, 클라이언트 라우터 또는 둘 다 업데이트합니다. 변경해야 할 일을 기준으로 선택하십시오.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>: 태그의 즉각적인 만료. 다음 읽기 (이동의 응답으로 배를 다시 렌더링하는 루트 포함) 신선한 데이터를 기다립니다. 동작이 읽을 때 사용-당신의-own-writes 그래서 사용자는 즉시 그들의 변화를 볼 수 있습니다. 서버 활동만.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>: stale-while-revalidate는 <code>'max'</code>와 같은 캐시 라이프 프로파일 태그의 새로 고침. 읽는 읽는 것은  stale 값을 얻고 신선한 fetch는 배경에서 발생합니다. 호출은 즉시 렌더링을 트리거하지 않습니다. 즉각적인 프로파일에 대한 클라이언트 캐시 동작을 참조하십시오. <a href="#/docs/app/api-reference/functions/updateTag#client-cache-behavior">↗ client cache behavior</a></li>
<li><a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a>: URL 경로에 의해 유효성. 한 루트가 영향을 받고 태그가 오버킬 때 사용.</li>
<li><a href="#/docs/app/api-reference/functions/refresh">refresh</a>: 캐시된 데이터가 유효하지 않고 현재 경로의 RSC Payload를 다시 읽습니다. 보기가 변경된 캐시 밖에 상태에 따라 달라집니다.</li>
</ul>
<p><code>updateTag</code>, <code>revalidatePath</code> 또는 <code>refresh</code> 실행 시, Next.js는 현재 경로 서버 측을 재 렌더링하고, 동작의 응답에 새로 렌더링 된 <a href="#/docs/app/glossary#rsc-payload">RSC Payload</a>를 포함하므로 페이지는 동일한 왕복의 변화를 반영합니다. <code>revalidateTag</code>는 stale-while-revalidate 프로파일을 의도적으로 건너 뛰는 즉시 렌더링을 건너 뛰고 있습니다.</p>
<p><a href="#/docs/app/api-reference/functions/redirect">redirect</a>과는 달리, 이러한 던짐의 아무도, 그래서 액션은 호출하고 여전히 콜러에 가치를 돌려받을 수 있습니다. 어떻게 재발효는 underlying 모델에 대한 작동을 참조하십시오. <a href="#/docs/app/guides/how-revalidation-works">↗ How revalidation works</a></p>
<h2 id="configuration">설정</h2>
<p><code>next.config.js</code>의 <a href="#/docs/app/api-reference/config/next-config-js/serverActions">experimental.serverActions</a> 옵션은 프레임워크 레벨 동작을 제어합니다.</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
module.exports = {
  experimental: {
    serverActions: {
      allowedOrigins: ['my-proxy.com', '*.my-proxy.com'],
      bodySizeLimit: '2mb',
    },
  },
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Server Action은 Next.js 14 이상에서 기본적으로 안정적이며 활성화됩니다. <code>experimental.serverActions</code>의 구성 API는 실험적 상태로 유지됩니다.</p>
</blockquote>
<p>폐쇄 암호화 키의 경우, 배포 환경에서 <code>NEXT_SERVER_ACTIONS_ENCRYPTION_KEY</code>을 설정합니다. Self-hosting : Server Functions Encrypt key for deploy-specific 지도를 참조하십시오. <a href="#/docs/app/guides/self-hosting#server-functions-encryption-key">↗ Self-hosting: Server Functions encryption key</a></p>
<h2 id="deployment-considerations">Deployment 고려사항</h2>
<p>각 서버 동작은 빌드 아트팩트의 일부인 동작 ID에 의해 식별됩니다. 새로운 배포는 일반적으로 새로운 ID를 생성 (Next.js는 소스가 변경되지 않을 때 대부분의 14 일에서 그들을 회전), 그래서 클라이언트는 여전히 이전 빌드를 실행할 수 있습니다 더 이상 존재하지 않는 행동 ID를 호출. 오류 표면은 " Server Action을 찾기 위해 실패". <a href="#/docs/app/guides/server-actions#security">↗ action ID</a> <a href="https://nextjs.org/docs/messages/failed-to-find-server-action">↗ Failed to find Server Action</a></p>
<p>방해를 최소화하기 위해:</p>
<ul>
<li>Active user가 중반 일 가능성이 있을 때 abrupt cutovers에 Prefer Rolling 배포.</li>
<li><code>NEXT_SERVER_ACTIONS_ENCRYPTION_KEY</code>을 인스턴스에서 안정적으로 유지하므로 작업 참조는 어디에서나 해독할 수 있습니다.</li>
<li>오류를 UI의 재발행 경로로 하드 실패보다는, 그래서 새로 고침은 사용자를 복구합니다.</li>
</ul>
<h2 id="next-steps">다음 단계</h2>
<p>Server Actions를 생성, 고정 및 구성에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/getting-started/mutating-data">데이터 변경</a> — 서버 함수와 서버 액션으로 데이터를 변경합니다.</li>
<li><a href="#/docs/app/guides/forms">양식</a>: React Server Actions를 사용하여 Next.js에서 양식을 만드는 방법을 알아보세요.</li>
<li><a href="#/docs/app/guides/data-security">Data Security</a>: Next.js에서 내장된 데이터 보안 기능을 배우고 애플리케이션의 데이터를 보호하기위한 모범 사례를 알아보세요.</li>
<li>server: <a href="#/docs/app/api-reference/directives/use-server">use server</a> 지시어를 사용하여 서버에서 코드를 실행하는 방법을 알아봅니다.</li>
<li><a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a>: revalidatePath 함수의 API 참조.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>: revalidateTag 함수의 API 참조.</li>
<li>리디렉션: 리디렉션 함수의 API 참조. <a href="#/docs/app/api-reference/functions/redirect">↗ redirect</a></li>
<li><a href="#/docs/app/api-reference/functions/refresh">새로 고침</a>: 새로 고침 기능을 위한 API 참고.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/serverActions">serverActions</a>: Next.js 애플리케이션에서 Server Actions 동작을 구성합니다.</li>
</ul>
`,
  en: `<p>A <strong>Server Action</strong> is a <a href="https://react.dev/reference/rsc/server-functions">React Server Function</a> invoked through React's action mechanisms, such as <code>&lt;form action&gt;</code>, <code>&lt;button formAction&gt;</code>, or a client-side transition.</p>
<p>You create one by adding the <a href="#/docs/app/api-reference/directives/use-server"><code>'use server'</code></a> directive, then invoke it from a form, or from an event handler or <code>useEffect</code> wrapped in <code>startTransition</code>. For the basics of creating and invoking Server Functions, see <a href="#/docs/app/getting-started/mutating-data">Mutating data</a> and the <a href="#/docs/app/guides/forms">Forms guide</a>.</p>
<p>This page covers the parts of Server Actions that are specific to Next.js: how they commonly map to mutations, how the response carries both returned data and re-rendered UI, how the client dispatches them, the security boundary the framework enforces, and the configuration available.</p>
<h2 id="sequential-dispatch-on-the-client">Sequential dispatch on the client</h2>
<p>Next.js dispatches Server Actions one at a time per client. If a user triggers three actions in quick succession, the second waits for the first to finish, then the third waits for the second. This keeps the re-rendered server tree consistent with the action result that produced it.</p>
<p>A consequence: do not rely on <code>Promise.all</code> to parallelize Server Actions from the client. If you need parallel work, do it inside a single Server Action, fetch in parallel from a <a href="#/docs/app/getting-started/fetching-data#server-components">Server Component</a>, or use a <a href="#/docs/app/guides/backend-for-frontend#manipulating-data">Route Handler</a> for non-mutation requests.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This is a property of the client dispatcher, not of Server Functions in general. The server does not queue Server Actions. Each one runs in its own request as it arrives, and can do anything an async function can do.</p>
</blockquote>
<h2 id="a-single-response-carries-data-and-ui">A single response carries data and UI</h2>
<p>When a Server Action triggers an immediate revalidation, Next.js does the work inside one HTTP request: it runs the action, then re-renders the current route server-side. The response that comes back contains both pieces in the same Flight stream:</p>
<ul>
<li>The action's return value, consumed by <code>useActionState</code> or the awaited promise on the client.</li>
<li>A newly rendered <a href="#/docs/app/glossary#rsc-payload">RSC Payload</a> for the current route, which the client commits as a seeded navigation.</li>
</ul>
<p>Your application code does not need a follow-up fetch to see the updated UI for the current page.</p>
<p>A re-render is included in the same response when the action does any of these:</p>
<ul>
<li>Calls <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a> or <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a> to immediately invalidate cached data.</li>
<li>Calls <a href="#/docs/app/api-reference/functions/revalidateTag#client-cache-behavior"><code>revalidateTag</code></a> with a profile that resolves to <code>expire: 0</code>, including <code>{ expire: 0 }</code>.</li>
<li>Calls <a href="#/docs/app/api-reference/functions/refresh"><code>refresh</code></a> to refetch the current route's RSC Payload.</li>
<li>Mutates cookies through <a href="#/docs/app/api-reference/functions/cookies#understanding-cookie-behavior-in-server-functions"><code>cookies()</code></a>. Setting or deleting a cookie automatically re-renders the current page so the UI reflects the new value.</li>
<li>Calls <a href="#/docs/app/api-reference/functions/redirect"><code>redirect</code></a>. The response navigates the router and streams the destination's RSC Payload.</li>
</ul>
<pre data-lang='ts title="app/posts/actions.ts"'><code>'use server'

import { revalidatePath } from 'next/cache'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

export async function createPost(formData: FormData) {
  const session = await auth()
  if (!session?.user) throw new Error('Unauthorized')

  await db.post.create({
    data: {
      title: String(formData.get('title')),
      authorId: session.user.id,
    },
  })

  revalidatePath('/posts')
}</code></pre>
<p>The mutation, the cache invalidation, and the page re-render all complete in a single roundtrip. Because <a href="#/docs/app/api-reference/functions/redirect#behavior"><code>redirect</code></a> throws a control-flow exception, any code after it does not run. Place revalidation calls before <code>redirect</code> if the destination needs the fresh data.</p>
<p><a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a> with a stale-while-revalidate profile is the exception: it marks the tag for background refresh and does <strong>not</strong> include a re-render in the action response. The page reflects the change on a later read. An action that does none of the above carries only its return value, and the current route is not re-rendered.</p>
<h2 id="security">Security</h2>
<p>A Server Action runs as a POST request against the page that invokes it. At build time, the <code>'use server'</code> directive tells the compiler to swap the function's implementation in client bundles for a reference (an action ID plus a dispatcher) that POSTs back to the server. The implementation stays on the server, but the route is reachable to anyone who can send the same POST. Treat every action as an untrusted entry point.</p>
<p>Next.js enforces a few framework-level protections:</p>
<ul>
<li><strong>CSRF check.</strong> The request's <code>Origin</code> is compared to the <code>Host</code> (or <code>X-Forwarded-Host</code>). Mismatches are rejected. Configure <a href="#/docs/app/api-reference/config/next-config-js/serverActions#allowedorigins"><code>experimental.serverActions.allowedOrigins</code></a> for proxy or CDN domains.</li>
<li><strong>Body size limit.</strong> Action requests are capped at 1MB by default. Configure <a href="#/docs/app/api-reference/config/next-config-js/serverActions#bodysizelimit"><code>experimental.serverActions.bodySizeLimit</code></a> when accepting larger payloads.</li>
<li><strong>Encrypted action IDs and dead code elimination.</strong> Action references are encrypted at build time, and unused Server Functions are stripped from client bundles so they have no public endpoint. See <a href="#/docs/app/guides/data-security#built-in-server-actions-security-features">Built-in Server Actions security features</a>.</li>
<li><strong>Closure variable encryption.</strong> Variables captured by an inline action are encrypted before being sent to the client. For multi-instance and self-hosted deployments, set <code>NEXT_SERVER_ACTIONS_ENCRYPTION_KEY</code> to a stable key shared across instances. See <a href="#/docs/app/guides/data-security#closures-and-encryption">Closures and encryption</a>.</li>
</ul>
<p>Framework protections are not a substitute for application-level checks. Inside every action:</p>
<ul>
<li><strong>Authenticate and authorize.</strong> Render-time gating (only rendering a form on an authenticated page) is not a security boundary, because requests can be sent without going through the UI.</li>
<li><strong>Validate inputs.</strong> Treat <code>FormData</code>, query parameters, and headers as untrusted.</li>
<li><strong>Constrain return values.</strong> Action returns are serialized to the client. Shape them to what the UI renders, not raw database records.</li>
</ul>
<p>For end-to-end patterns including a Data Access Layer, return-value tainting, and rate limiting, see the <a href="#/docs/app/guides/data-security#mutating-data">Data Security guide</a>.</p>
<p>Destructive operations like deletes may warrant stronger handling, such as elevated session checks or re-authentication, and a loud failure when those checks miss.</p>
<pre data-lang='ts highlight={6,7,8} title="app/posts/actions.ts"'><code>'use server'

import { auth } from '@/lib/auth'

export async function deletePost(postId: string) {
  const session = await auth()
  if (!session?.user) throw new Error('Unauthorized')
  if (!(await canDelete(session.user, postId))) throw new Error('Forbidden')

  await db.post.delete({ where: { id: postId } })
}</code></pre>
<p>If you've enabled the experimental <a href="#/docs/app/api-reference/config/next-config-js/authInterrupts"><code>authInterrupts</code></a> flag, you can throw <a href="#/docs/app/api-reference/functions/unauthorized"><code>unauthorized()</code></a> and <a href="#/docs/app/api-reference/functions/forbidden"><code>forbidden()</code></a> from <code>next/navigation</code> instead, so Next.js renders the corresponding <code>unauthorized.tsx</code> / <code>forbidden.tsx</code> UI segment automatically.</p>
<p>For example, a client legitimately tells the server <em>which</em> item to act on, but it should not supply the row's contents or ownership. Send a reference (typically an ID) plus the user's change, and re-read the rest from a trusted source using the session. Schema validation (zod or similar) only checks the <em>shape</em> of the input. A well-formed <code>Item</code> object can still refer to a row the caller does not own.</p>
<pre data-lang='ts title="app/items/actions.ts"'><code>'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

// Unsafe: no auth, no ownership check. The whole item, including its id, comes
// from the client, so anyone who can POST here can mark any item complete.
export async function completeItemUnsafe(item: Item) {
  await db.item.update({ where: { id: item.id }, data: { completed: true } })
}

// Safe: take only the change, derive identity from the session, look up by ownership.
export async function completeItem(itemId: string) {
  const session = await auth()
  if (!session?.user) return

  const item = await db.item.findFirst({
    where: { id: itemId, ownerId: session.user.id },
  })
  if (!item) return

  await db.item.update({ where: { id: item.id }, data: { completed: true } })
}</code></pre>
<h2 id="choosing-a-cache-update">Choosing a cache update</h2>
<p>After mutating data, on-demand revalidation updates the server cache, the client router, or both. Choose based on what needs to change:</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a>: immediate expiration of a tag. The next read (including the route re-render that ships with the action's response) waits for fresh data. Use when the action needs <strong>read-your-own-writes</strong> so the user immediately sees their change. Server Actions only.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a>: stale-while-revalidate refresh of a tag with a cache-life profile such as <code>'max'</code>. Subsequent reads get the stale value while a fresh fetch happens in the background. The call does <strong>not</strong> trigger an immediate re-render. See <a href="#/docs/app/api-reference/functions/updateTag#client-cache-behavior">client cache behavior</a> for immediate-expiry profiles.</li>
<li><a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a>: invalidate by URL path. Use when one route is affected and tagging is overkill.</li>
<li><a href="#/docs/app/api-reference/functions/refresh"><code>refresh</code></a>: refetch the current route's RSC Payload without invalidating cached data. Use when the view depends on state outside the cache that the action just changed.</li>
</ul>
<p>When <code>updateTag</code>, <code>revalidatePath</code>, or <code>refresh</code> runs, Next.js re-renders the current route server-side and includes a newly rendered <a href="#/docs/app/glossary#rsc-payload">RSC Payload</a> in the action's response, so the page reflects the change in the same roundtrip. <code>revalidateTag</code> with a stale-while-revalidate profile intentionally skips that immediate re-render.</p>
<p>Unlike <a href="#/docs/app/api-reference/functions/redirect"><code>redirect</code></a>, none of these throw, so an action can call them and still return a value to the caller. See <a href="#/docs/app/guides/how-revalidation-works">How revalidation works</a> for the underlying model.</p>
<h2 id="configuration">Configuration</h2>
<p>The <a href="#/docs/app/api-reference/config/next-config-js/serverActions"><code>experimental.serverActions</code></a> option in <code>next.config.js</code> controls framework-level behavior:</p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
module.exports = {
  experimental: {
    serverActions: {
      allowedOrigins: ['my-proxy.com', '*.my-proxy.com'],
      bodySizeLimit: '2mb',
    },
  },
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Server Actions are stable and enabled by default in Next.js 14 and later. The configuration API under <code>experimental.serverActions</code> remains experimental.</p>
</blockquote>
<p>For the closure encryption key, set <code>NEXT_SERVER_ACTIONS_ENCRYPTION_KEY</code> in the deployment environment. See <a href="#/docs/app/guides/self-hosting#server-functions-encryption-key">Self-hosting: Server Functions encryption key</a> for deployment-specific guidance.</p>
<h2 id="deployment-considerations">Deployment considerations</h2>
<p>Each Server Action is identified by the <a href="#/docs/app/guides/server-actions#security">action ID</a> that is part of its build artifacts. New deployments typically generate new IDs (Next.js rotates them at most every 14 days, even when the source is unchanged), so a client still running the previous build may invoke an action ID that no longer exists. The error surfaces as "<a href="https://nextjs.org/docs/messages/failed-to-find-server-action">Failed to find Server Action</a>".</p>
<p>To minimize disruption:</p>
<ul>
<li>Prefer rolling deployments over abrupt cutovers when active users are likely to be mid-mutation.</li>
<li>Keep <code>NEXT_SERVER_ACTIONS_ENCRYPTION_KEY</code> stable across instances so action references remain decryptable everywhere.</li>
<li>Surface the error as a retry path in the UI rather than a hard failure, so a refresh recovers the user.</li>
</ul>
<h2 id="next-steps">Next steps</h2>
<p>Learn more about creating, securing, and configuring Server Actions.</p>
<ul>
<li><a href="#/docs/app/getting-started/mutating-data">Mutating Data</a>: Learn how to mutate data using Server Functions and Server Actions in Next.js.</li>
<li><a href="#/docs/app/guides/forms">Forms</a>: Learn how to create forms in Next.js with React Server Actions.</li>
<li><a href="#/docs/app/guides/data-security">Data Security</a>: Learn the built-in data security features in Next.js and learn best practices for protecting your application's data.</li>
<li><a href="#/docs/app/api-reference/directives/use-server">use server</a>: Learn how to use the use server directive to execute code on the server.</li>
<li><a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a>: API Reference for the revalidatePath function.</li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>: API Reference for the revalidateTag function.</li>
<li><a href="#/docs/app/api-reference/functions/redirect">redirect</a>: API Reference for the redirect function.</li>
<li><a href="#/docs/app/api-reference/functions/refresh">refresh</a>: API Reference for the refresh function.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/serverActions">serverActions</a>: Configure Server Actions behavior in your Next.js application.</li>
</ul>
`
})
