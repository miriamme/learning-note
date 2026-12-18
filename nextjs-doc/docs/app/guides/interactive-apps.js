registerDocument("/docs/app/guides/interactive-apps", {
  ko: `<p>사용자 상호 작용이 서버 측 작업을 필요로 할 때, 결과는 즉시 사용할 수 없습니다. 네트워크 요청은 완료할 수 없는 금액을 가지고 성공하거나 실패할 수 있습니다. 대기 중 고객은 피드백을 제공하고 해당 국가에 응답해야 합니다. 그렇지 않으면, 사용자는 stale 데이터를보고 어떤 일이 일어나는지 궁금할 수 있습니다.</p>
<p>이 가이드는 Taskboard라는 작업 관리 앱에 대한 응답 피드백을 추가합니다. 각 단계는 서버가 응답하기 전에 스트리밍 느린 읽기에서 실행을 확인하는 다른 종류의 Pending 작업을 처리합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>이 가이드의 패턴은 <a href="https://web.dev/articles/vitals">Core Web Vitals</a>를 향상시킵니다. <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a>와 스트리밍은 <a href="https://web.dev/articles/fcp">FCP</a>와 <a href="https://web.dev/articles/lcp">LCP</a>를 낮추고 쉘 페인트를 붓고 느리게 읽습니다. Optimistic UI와 전환은 클릭 프레임을 빠르게 유지함으로써 <a href="https://web.dev/articles/inp">INP</a>를 낮춥니다. 다음 경로에 FCP, LCP, 그리고 가까운 목적지 페이지에 INP를 만듭니다. 이 패턴은 도움이되지만 일반적인 INP 작업을 대체하지 않습니다. 덜 클라이언트 자바 스크립트를 배송하고 상호 작용 중에 차단을 피하십시오.</p>
</blockquote>
<h2 id="example">예제</h2>
<p>주문 패턴 :로드 경계 뒤에 느린 데이터를 스트리밍하고 즉시 우선 순위를 추가하여 콜백 프로와 재사용 가능한 필터를 구축하고, 확인하기 전에 코멘트를 표시하고, 드롭에 열 사이에 카드 이동하고, 생성 대화 상자에서 양식 라이프 사이클을 관리하고, 부모에게 신호 종료를 호출합니다. 마지막 단계는 재사용 가능한 읽기를 캐시합니다. 그래서 탐색은 즉시 유지됩니다.</p>
<p>동반자 Taskboard 데모 (<a href="https://github.com/nextjs/async-react-demo">source</a>)는 이 가이드에서 각 패턴을 볼 수 있습니다. <a href="https://async-react-demo.labs.vercel.dev">↗ Taskboard demo</a></p>
<p>앱은 기능에 의해 구성됩니다. 작업 영역 ( 쿼리, 서버 기능 및 컴포넌트)에 대한 모든 것은 <code>features/task/</code> 아래에 있습니다. <code>components/ui/</code>에서 라이브 UI primitives, <code>app/</code> 작곡 기능 컴포넌트의 페이지. 이 가이드의 파일 경로는 그 구조를 따르고 있습니다.</p>
<p>시작점은 <a href="#/docs/app/guides/streaming">&lt;Suspense&gt;</a> 경계와 캐싱이 없는 데이터베이스에서 작업과 의견을 읽는 Server Component 앱입니다. Client Components 호출 서버 기능에 해당 데이터가 mutate. 각 뮤테이션 후, 서버 함수는 <a href="#/docs/app/api-reference/functions/refresh">refresh()</a>를 호출하므로 서버는 신선한 데이터로 렌더링됩니다. <a href="#/docs/app/getting-started/mutating-data">↗ Server Functions</a></p>
<pre data-lang='ts title="features/task/task-actions.ts"'><code>'use server'

import { refresh } from 'next/cache'
import { PRIORITY_CYCLE } from '@/lib/data'
import { getTaskById, updateTaskPriority } from '@/lib/db'

export async function cyclePriority(taskId: string) {
  const task = await getTaskById(taskId)
  if (!task) return null
  const newPriority = PRIORITY_CYCLE[task.priority]
  await updateTaskPriority(taskId, newPriority)
  refresh()
  return newPriority
}</code></pre>
<h3 id="step-1-stream-slow-data-with-suspense">1 단계 : Suspense와 느린 데이터 스트림</h3>
<p>작업 세부 사항 페이지는 작업과 그 의견을 읽습니다. 둘 다 페이지 컴포넌트의 상단에 기다리고있을 때, 가장 느린 읽기가 해결 될 때까지 전체 페이지 블록.</p>
<pre data-lang='tsx title="app/task/[id]/page.tsx"'><code>import { getTask } from '@/features/task/task-queries'
import { TaskDetail } from '@/features/task/components/task-detail'
import { CommentSection } from '@/features/task/components/comment-section'

export default async function TaskPage({ params }) {
  const { id } = await params
  const task = await getTask(id)

  return (
    &lt;div&gt;
      &lt;TaskDetail task={task} /&gt;
      &lt;CommentSection taskId={id} /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>이 버전으로 <code>getTask</code>이 해결 될 때까지 렌더링하지 않고, 의견은 그 후만 시작.</p>
<p>별도의 컴포넌트로 읽을 수 있는 분할은 각각 약속을 통과하고 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a>에서 포장합니다. 페이지는 비동기적이며, 쉘을 즉시 반환하며, 서버는 각 섹션을 데이터가 해결합니다.</p>
<pre data-lang='tsx title="app/task/[id]/page.tsx"'><code>import { Suspense } from 'react'
import {
  TaskDetail,
  TaskDetailSkeleton,
} from '@/features/task/components/task-detail'
import {
  CommentSection,
  CommentSectionSkeleton,
} from '@/features/task/components/comment-section'

export default function TaskPage({ params }) {
  return (
    &lt;div&gt;
      &lt;Suspense fallback={&lt;TaskDetailSkeleton /&gt;}&gt;
        {params.then(({ id }) =&gt; (
          &lt;&gt;
            &lt;TaskDetail id={id} /&gt;
            &lt;Suspense fallback={&lt;CommentSectionSkeleton /&gt;}&gt;
              &lt;CommentSection taskId={id} /&gt;
            &lt;/Suspense&gt;
          &lt;/&gt;
        ))}
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>각 단면도 성분은 그것의 자신의 자료를 기다립니다:</p>
<pre data-lang='tsx title="features/task/components/task-detail.tsx"'><code>export async function TaskDetail({ id }) {
  const task = await getTask(id)
  return &lt;TaskHeader task={task} /&gt;
}</code></pre>
<p>JSX의 <code>params.then()</code> 인라인 호출은 페이지 동기를 유지한다. 외부 <code>&lt;Suspense&gt;</code>는 기적 해상도와 작업 세부 정보를 읽습니다. <code>TaskDetail</code>가 해결되면 React는 <code>CommentSectionSkeleton</code>를 표시하는 작업 헤더와 배열된 <code>&lt;Suspense&gt;</code> 경계를 나타냅니다.</p>
<p>쉘은 이제 즉시 페인트, <code>getTask</code>이 해결될 때 작업 헤더 스트림, 의견 섹션은 <code>getComments</code>가 해결될 때 다음과 같습니다.</p>
<p><a href="#/docs/app/guides/streaming">스트리밍</a> 패턴에 더 많은 경우 스트리밍 가이드를 참조하십시오.</p>
<h3 id="step-2-respond-instantly-to-a-toggle">2 단계 : toggle에 즉시 응답</h3>
<p>각 작업 카드는 낮은, 중간, 높은 클릭으로 사이클을 우선 순위 표시를 가지고 있습니다.</p>
<p>버튼은 서버에서 <code>priority</code> prop을 렌더링합니다. Server Function을 호출하면 뮤테이션이 시작되지만 현재 렌더링에서 prop이 변경되지 않습니다.</p>
<p>여기서 Server Function은 직접 호출됩니다.</p>
<pre data-lang='tsx title="features/task/components/task-card.tsx"'><code>'use client'

import { cyclePriority } from '@/features/task/task-actions'

export function TaskCard({ id, priority }) {
  return (
    &lt;button onClick={() =&gt; cyclePriority(id)} className={priorityDot[priority]}&gt;
      {priority}
    &lt;/button&gt;
  )
}</code></pre>
<p>dot를 클릭하면 Server Function이 실행되지만, 다음 서버 렌더링이 도착할 때까지 이전 <code>priority</code> prop을 렌더링합니다.</p>
<p><a href="https://react.dev/reference/react/useOptimistic">useOptimistic</a>과 <a href="https://react.dev/reference/react/useTransition">useTransition</a>로 직접 통화를 교체합니다. <code>useOptimistic</code>은 stale prop의 장소에 렌더링하는 값을 제공하며 <code>useTransition</code>는 전환의 일부로 Server Function을 실행합니다. 최적화 값은 그 전환이 종료되는 것과 같이 오래 적용됩니다.</p>
<pre data-lang='tsx title="features/task/components/task-card.tsx"'><code>'use client'

import { useOptimistic, useTransition } from 'react'
import { cyclePriority } from '@/features/task/task-actions'
import { PRIORITY_CYCLE } from '@/lib/data'

export function TaskCard({ id, priority }) {
  const [optimisticPriority, setOptimisticPriority] = useOptimistic(priority)
  const [, startTransition] = useTransition()

  function handlePriority() {
    startTransition(async () =&gt; {
      setOptimisticPriority(PRIORITY_CYCLE[optimisticPriority])
      await cyclePriority(id)
    })
  }

  return (
    &lt;button
      onClick={handlePriority}
      className={priorityDot[optimisticPriority]}
    &gt;
      {optimisticPriority}
    &lt;/button&gt;
  )
}</code></pre>
<p><code>setOptimisticPriority</code> 통화는 현재 프레임에서 UI를 업데이트하여 사이클의 다음 값으로 업데이트합니다. 프로 대신 <code>optimisticPriority</code>에서 읽기는 스테이플 마감 값을 읽기보다 빠른 더블 클릭 사이클을 올바르게 의미합니다.</p>
<p>전환 끝과 신선한 데이터가 도착하면 새로운 서버 렌더링 된 프로에 최적화 된 값이 뒤집습니다. <code>useTransition</code>의 서버 기능이 발생하면 오류가 수동 <code>try</code> / <code>catch</code>없이 가장 가까운 오류 경계로 전달됩니다. <a href="#/docs/app/api-reference/file-conventions/error">↗ error boundary</a></p>
<p>색상은 이제 순간을 변경합니다. 다시 사이클을 클릭하여 첫 번째 뮤테이션을 완료하지 않고 다음 값으로 다시 클릭합니다.</p>
<h3 id="step-3-filter-with-pending-feedback">3 단계 : 보류 피드백 필터</h3>
<p>보드에는 라벨 필터 칩 (디자인, Frontend, Backend)이 있습니다. 칩 업데이트를 클릭하면 작업 목록을 필터링 할 수 있습니다.</p>
<p>선택한 필터는 URL에서 제공됩니다. <code>router.push()</code> 호출은 클라이언트 탐색을 시작하고 서버는 새로운 검색 퍼레이드를 사용하여 보드를 다시 렌더링합니다. 그 탐색이 완료 될 때까지, 페이지는 오래된 URL 상태를 렌더링합니다.</p>
<p><code>router.push()</code>은 직접 호출됩니다.</p>
<pre data-lang='tsx title="features/task/components/label-filter.tsx"'><code>'use client'

import { useRouter, useSearchParams } from 'next/navigation'

export function LabelFilter() {
  const router = useRouter()
  const searchParams = useSearchParams()

  function handleFilter(value: string | null) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) params.set('label', value)
    else params.delete('label')
    router.push(\`/?\${params.toString()}\`)
  }

  // ...render chips with onClick={handleFilter}
}</code></pre>
<p>이 버전으로 <code>router.push()</code>은 탐색을 시작하지만 로컬 시동 상태가 없습니다. 칩은 오래된 URL 값을 렌더링하고 보드는 새로운 서버 렌더링이로드되지 않는 기호를 제공합니다.</p>
<p>필터를 두 개의 컴포넌트로 분리하십시오. <code>LabelFilter</code>은 쿼리 문자열 업데이트를 소유하고 모든 권유 피드백을 처리하는 재사용 가능한 <code>ChipGroup</code>로 탐색 콜백을 전달합니다.</p>
<pre data-lang='tsx title="features/task/components/label-filter.tsx"'><code>'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { ChipGroup } from '@/components/ui/chip-group'

const labels = [
  { label: 'Design', value: 'design' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
]

export function LabelFilter() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const current = searchParams.get('label') ?? null

  function filterAction(value: string | null) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set('label', value)
    } else {
      params.delete('label')
    }
    router.push(\`/?\${params.toString()}\`)
  }

  return (
    &lt;ChipGroup items={labels} value={current} changeAction={filterAction} /&gt;
  )
}</code></pre>
<p><code>LabelFilter</code> 앱이 탐색하고 자체의 시판 상태를 파악하는 것을 결정합니다.</p>
<h4 id="handle-pending-feedback-internally">내부의 핸들을 푸딩 피드백</h4>
<p><code>ChipGroup</code>은 <code>changeAction</code> prop을 받아들이고 자체 <code>startTransition</code> 내부에 호출합니다. 이 두 <code>useOptimistic</code> Hooks를 사용합니다. 선택한 칩을 위해 하나, 조상 컴포넌트가 스타일의 데이터 압축 속성에 대한 하나 :</p>
<pre data-lang='tsx title="components/ui/chip-group.tsx"'><code>'use client'

import { startTransition, useOptimistic } from 'react'

export function ChipGroup({ items, value, changeAction }) {
  const [optimisticValue, setOptimisticValue] = useOptimistic(value)
  const [isPending, setIsPending] = useOptimistic(false)

  function handleClick(newValue) {
    startTransition(async () =&gt; {
      setOptimisticValue(newValue)
      setIsPending(true)
      await changeAction(newValue)
    })
  }

  return (
    &lt;div className="flex gap-1.5" data-pending={isPending ? '' : undefined}&gt;
      {items.map((item) =&gt; (
        &lt;button
          key={item.value}
          onClick={() =&gt;
            handleClick(item.value === optimisticValue ? null : item.value)
          }
          className={item.value === optimisticValue ? 'active' : ''}
        &gt;
          {item.label}
        &lt;/button&gt;
      ))}
    &lt;/div&gt;
  )
}</code></pre>
<p>소비자는 콜백 (<code>changeAction</code>)을 통과하고, 디자인 컴포넌트는 전환 내부에 실행합니다. 컨벤션에 의해 <code>action</code> 또는 <code>Action</code> 신호로 suffixed라는 prop이 동작합니다. <code>action</code>의 노출은 React docs의 컴포넌트에서 이 패턴에 대해 보여줍니다. <a href="https://react.dev/reference/react/useTransition#exposing-action-props-from-components">↗ Exposing action props from components</a></p>
<p><code>ChipGroup</code> 루트 요소의 <code>data-pending</code> 속성은 조상 컴포넌트가 CSS를 통해 어떤 조정없이 반응합니다. 홈 페이지의 보드는 <code>group-has-data-pending:opacity-50</code>를 사용하여 전환이 실행되고, 골격을 가진 보드를 교체하지 않고 디엠을 사용합니다. <code>ChipGroup</code>는 <code>group</code> 요소 내부 렌더링 때문에, 속성은 스타일링을위한 모든 조상에 사용할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>group-has-data-pending:</code> 및 <code>has-data-pending:</code>는 <code>data-pending</code> toggles 할 때마다 고정 된 하위 트리 위에 브라우저가 다시 증발하는 CSS <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/:has">:has()</a> 선택기로 컴파일합니다. 그곳에 싸게 유지 때문에 보드가 필터 당 두 번만 떼어 내고 (Step 5)는 그것을 훔치는. 드래그 또는 스크롤과 같은 고주파 상호 작용에 넓은 <code>:has()</code> 앵커 견인이 가능한 경우 대신 클라이언트 상태에 도달하면 큰 서브 트리에 반복 된 재순환이 추가됩니다.</p>
</blockquote>
<p>"Frontend"칩은 현재 프레임에 강조합니다. 필터링 된 데이터로드가 있지만 필터 작업으로 업데이트 된 보드 디엠.</p>
<h3 id="step-4-add-comments-with-instant-feedback">4 단계 : 즉각적인 피드백을 추가</h3>
<p>작업 세부 페이지에는 주석 섹션이 있습니다. 코멘트를 제출하면 서버의 새로운 데이터를 작성하지만 서버 컴포넌트는 지속 목록을 렌더링하므로 다음 서버 렌더링이 도착 할 때까지 새로운 의견을 포함 할 수 없습니다.</p>
<p>여기에 코멘트 양식은 입력을 위해 제어 된 상태를 사용하고 Server Function을 직접 호출합니다.</p>
<pre data-lang='tsx title="features/task/components/comment-form.tsx"'><code>'use client'

import { useState } from 'react'
import { addComment } from '@/features/task/task-actions'

export function CommentForm({ taskId }) {
  const [content, setContent] = useState('')

  async function handleSubmit() {
    if (!content.trim()) return
    await addComment(taskId, content)
    setContent('')
  }

  return (
    &lt;div&gt;
      &lt;input
        value={content}
        onChange={(e) =&gt; setContent(e.target.value)}
        placeholder="Write a comment..."
      /&gt;
      &lt;button onClick={handleSubmit}&gt;Send&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>이 버전에서는 Server Function이 제출되지만, 입력된 체재는 채워져 서버가 응답할 때까지 변경하지 않습니다.</p>
<p>댓글 목록을 두 부분으로 분할합니다. 서버 컴포넌트는 persisted 주석을 렌더링하고 클라이언트 컴포넌트는 <code>useOptimistic([])</code>을 빈 초기 배열으로 사용하여 만 종료 된 의견 만 추적합니다. 전환이 완료되면 새로운 렌더링은 신선한 데이터로 도착합니다. 빈번한 목록 재설정 및 실제 댓글은 서버 렌더링 목록에서 나타납니다.</p>
<pre data-lang='tsx title="features/task/components/optimistic-comments.tsx"'><code>'use client'

import { useOptimistic, useRef } from 'react'
import { addComment } from '@/features/task/task-actions'
import { CommentCard } from './comment-card'

export function OptimisticComments({ taskId }) {
  const [pendingComments, setPendingComments] = useOptimistic([])
  const formRef = useRef(null)

  return (
    &lt;&gt;
      &lt;form
        ref={formRef}
        action={async (formData) =&gt; {
          const content = formData.get('content')?.trim()
          if (!content) return
          formRef.current?.reset()

          const id = crypto.randomUUID()
          setPendingComments((current) =&gt; [
            {
              id,
              content,
              userName: 'You',
              createdAt: new Date().toISOString(),
            },
            ...current,
          ])

          await addComment(taskId, content)
        }}
      &gt;
        &lt;input name="content" placeholder="Write a comment..." required /&gt;
        &lt;button type="submit"&gt;Send&lt;/button&gt;
      &lt;/form&gt;
      {pendingComments.map((comment) =&gt; (
        &lt;CommentCard key={comment.id} comment={comment} pending /&gt;
      ))}
    &lt;/&gt;
  )
}</code></pre>
<p>제출에 3 가지가 발생합니다.</p>
<ol>
<li><code>formRef.current?.reset()</code>은 직접 DOM 조작을 통해 입력을 지웁니다. 전환 내부에서 <a href="https://react.dev/reference/react/useState">useState</a> 세터는 전환이 완료 될 때까지 끊어지지만 <code>useOptimistic</code> 세터와 직접 DOM 호출은 <code>formRef.reset()</code>가 현재 프레임에 적용됩니다.</li>
<li><code>setPendingComments</code>은 클라이언트 생성 된 UUID와 함께 시동 목록에 새로운 의견을 추가합니다.</li>
<li><code>action</code>은 전환 내부 핸들러를 실행합니다.</li>
</ol>
<p>서버 컴포넌트는 다음과 같은 실제 목록을 렌더링합니다.</p>
<pre data-lang='tsx title="features/task/components/comment-section.tsx"'><code>import { getComments } from '@/features/task/task-queries'
import { CommentCard } from './comment-card'
import { OptimisticComments } from './optimistic-comments'

async function CommentSection({ taskId }) {
  const comments = await getComments(taskId)

  return (
    &lt;div&gt;
      &lt;OptimisticComments taskId={taskId} /&gt;
      {comments.map((comment) =&gt; (
        &lt;CommentCard key={comment.id} comment={comment} /&gt;
      ))}
    &lt;/div&gt;
  )
}</code></pre>
<p>입력은 이제 제출에 대해 명확하고 제출 된 댓글 카드는 목록의 상단에 나타납니다. 서버가 확인되면, 퇴색 카드가 사라지고 실제 댓글은 서버 렌더링 목록에서 그 자리가 걸립니다.</p>
<h3 id="step-5-move-cards-between-columns">5 단계 : 열 사이의 카드 이동</h3>
<p>보드에는 세 개의 열이 있습니다. Todo, In Progress 및 Done. 각 열은 서버 제공 <code>tasks</code> prop에서 <code>tasks</code>을 렌더링합니다.</p>
<p>카드를 드롭하면 새로운 상태를 작성하는 Server Function을 시작합니다. <code>tasks</code> prop은 다음 서버 렌더링이 도착할 때까지 변경하지 않습니다. 따라서 클라이언트는 종료 이동을 위해 임시 작업 목록을 필요로합니다.</p>
<p>여기서 Server Function은 드롭에 호출됩니다.</p>
<pre data-lang='tsx title="features/task/components/board.tsx"'><code>'use client'

import { use } from 'react'
import { updateStatus } from '@/features/task/task-actions'

export function Board({ tasksPromise }) {
  const tasks = use(tasksPromise)

  function handleDrop(targetStatus, taskId) {
    updateStatus(taskId, targetStatus)
  }

  // ...render columns from tasks
}</code></pre>
<p>컴포넌트는 부모 서버 컴포넌트 (단계 1's <code>&lt;Suspense&gt;</code> 경계 참조)에서 약속을 받고 <a href="https://react.dev/reference/react/use">use</a>로 뽑아줍니다. 이 버전으로, "Todo"에서 "In Progress"에 카드가 이전 열에 유지하면서 서버가 업데이트를 처리하고 응답이 도착한 후 새로운 열로 이동합니다.</p>
<p>현재 프레임의 카드의 상태를 다시 맵하기 위해 감속기 <code>useOptimistic</code>을 추가하십시오. 감속기는 전체 작업 목록을 수신하고 카드를 이동시키는 작업을 설명합니다.</p>
<pre data-lang='tsx title="features/task/components/board.tsx"'><code>'use client'

import { startTransition, use, useOptimistic } from 'react'
import { toast } from 'sonner'
import { updateStatus } from '@/features/task/task-actions'

export function Board({ tasksPromise }) {
  const tasks = use(tasksPromise)
  const [optimisticTasks, moveTask] = useOptimistic(
    tasks,
    (currentTasks, action: { taskId: string; status: Status }) =&gt;
      currentTasks.map((t) =&gt;
        t.id === action.taskId ? { ...t, status: action.status } : t
      )
  )

  function handleDrop(targetStatus, taskId) {
    startTransition(async () =&gt; {
      moveTask({ taskId, status: targetStatus })
      const result = await updateStatus(taskId, targetStatus)
      if (!result.success) toast.error(result.error)
    })
  }

  return (
    &lt;div className="grid grid-cols-3 gap-4"&gt;
      {columns.map((col) =&gt; (
        &lt;Column
          key={col.status}
          tasks={optimisticTasks.filter((t) =&gt; t.status === col.status)}
          onDrop={(taskId) =&gt; handleDrop(col.status, taskId)}
        /&gt;
      ))}
    &lt;/div&gt;
  )
}</code></pre>
<p>작업 목록에서 흡진기 맵을 제거하고 나머지 변경을 남겨 둔 표정 카드의 상태를 업데이트하십시오. 배경이 중간 드래그에 도착하면, 예를 들어, polling 또는 다른 사용자의 뮤테이션에서, React는 업데이트 된 기본 데이터를 사용하여 흡진기를 다시 실행하므로 낙관적인 움직임은 신선한 데이터의 상단에 앉아 있습니다. Server Function은 작업이 더 이상 존재하지 않을 때 오류 결과를 반환합니다. 클라이언트가 토스트에 표시되어 있습니다.</p>
<p>이 단계는 <code>useTransition</code> 대신 독립 <code>startTransition</code>을 사용하여 Hook의 <code>isPending</code>는 단계 3에서 보드 페이드를 트리거합니다. 낙관적인 움직임은 이미 시각적인 의견을 커버합니다, 그래서 공시 표시는 필요하지 않습니다. Server Function이 예상 오류를 반환하면 카드가 뒤집습니다. 오류가 가장 가까운 오류 경계로 전달되지 않았습니다. <a href="#/docs/app/getting-started/error-handling">↗ error boundary</a></p>
<p>"Todo"에서 "In Progress"로 카드가 등장하면 현재 대상 열에 착륙하면 출시됩니다.</p>
<h3 id="step-6-manage-form-lifecycle">6 단계 : 양식 수명주기 관리</h3>
<p>보드는 "New Task"버튼을 사용하여 만들 대화 상자를 엽니다. 양식 동작은 서버에서 작업을 생성하고, 그 후에 보드를 새로 고침합니다. 예시에는 <code>open</code> 및 <code>onOpenChange</code>을 수용하고, 작업대 대화 상자가 닫히는 내용이 포함되어 있지 않는 <code>Dialog</code> 컴포넌트를 사용합니다. <a href="https://github.com/nextjs/async-react-demo/blob/main/src/components/ui/dialog.tsx">↗ Taskboard dialog</a></p>
<p>대화 상자는 작업이 종료되는 동안 클라이언트 상태의 세 조각을 좌표합니다. 제출 버튼, 필드 값, 대화 상자가 열리면 <a href="https://react.dev/reference/react/useActionState">useActionState</a>은 모든 3을 처리합니다.</p>
<p>여기에 양식은 제출 상태를 수동으로 관리하고 <code>onSubmit</code> 핸들러의 Server Function을 호출합니다.</p>
<pre data-lang='tsx title="features/task/components/create-task-modal.tsx"'><code>'use client'

import { useState } from 'react'
import { createTask } from '@/features/task/task-actions'

export function CreateTaskModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const title = formData.get('title')
    if (!title.trim()) return

    setIsSubmitting(true)
    await createTask(formData)
    setIsSubmitting(false)
    setIsOpen(false)
  }

  return (
    &lt;Dialog open={isOpen} onOpenChange={setIsOpen}&gt;
      &lt;form onSubmit={handleSubmit}&gt;
        &lt;input name="title" placeholder="Task title..." required /&gt;
        &lt;button type="submit" disabled={isSubmitting}&gt;
          {isSubmitting ? 'Creating...' : 'Create Task'}
        &lt;/button&gt;
      &lt;/form&gt;
    &lt;/Dialog&gt;
  )
}</code></pre>
<p>이 버전으로, 제출 핸들러가 실행되지만 두 개의 별도의 <code>useState</code> 통화는 종료 상태를 관리합니다. 보드의 앞에 대화 상자가 새로운 작업을 보여줍니다. <code>setIsOpen(false)</code>가 전이의 외부 화재로 인해.</p>
<p><code>useActionState</code>은 모든 세 가지 문제를 처리합니다. <code>isPending</code>는 버튼, 필드의 반환 상태 및 대화 상자 주변의 포장을 처리합니다.</p>
<p>먼저 Server Function에 대한 유효성을 이동합니다. 유효성 검사가 실패하면 <code>createTask</code>은 제출 된 텍스트와 함께 필드 오류를 반환합니다.</p>
<pre data-lang='ts title="features/task/task-actions.ts"'><code>'use server'

import { z } from 'zod'
import { refresh } from 'next/cache'
import { insertTask } from '@/lib/db'

const createTaskSchema = z.object({
  title: z.string().trim().min(1, 'Title is required'),
  description: z.string().optional().default(''),
})

export async function createTask(formData: FormData) {
  const title = String(formData.get('title') ?? '')
  const description = String(formData.get('description') ?? '')
  const parsed = createTaskSchema.safeParse({ title, description })
  if (!parsed.success) {
    return {
      success: false as const,
      values: { title, description },
      errors: z.flattenError(parsed.error).fieldErrors,
    }
  }

  await insertTask(parsed.data)
  refresh()
  return { success: true as const }
}</code></pre>
<p>그런 다음 대화 상자 내부의 자체 컴포넌트에서 양식을 렌더링하고 <code>successAction</code> prop로 성공해야 할 일을 전달하십시오.</p>
<pre data-lang='tsx title="features/task/components/create-task-modal.tsx"'><code>'use client'

import { useActionState, startTransition, useState } from 'react'
import { toast } from 'sonner'
import { createTask } from '@/features/task/task-actions'

export function CreateTaskModal() {
  const [isOpen, setIsOpen] = useState(false)

  function taskCreatedAction() {
    setIsOpen(false)
    toast.success('Task created')
  }

  return (
    &lt;Dialog open={isOpen} onOpenChange={setIsOpen}&gt;
      &lt;CreateTaskForm successAction={taskCreatedAction} /&gt;
    &lt;/Dialog&gt;
  )
}

function CreateTaskForm({ successAction }) {
  const [state, formAction, isPending] = useActionState(
    async (_prev, formData) =&gt; {
      const result = await createTask(formData)
      if (!result.success) return result

      startTransition(successAction)
      return null
    },
    null
  )
  const titleError = state?.errors.title?.[0]

  return (
    &lt;form action={formAction}&gt;
      &lt;input
        name="title"
        placeholder="Task title..."
        defaultValue={state?.values.title}
        aria-required="true"
        aria-invalid={titleError ? true : undefined}
      /&gt;
      {titleError &amp;&amp; &lt;p role="alert"&gt;{titleError}&lt;/p&gt;}
      &lt;input
        name="description"
        placeholder="Describe the task..."
        defaultValue={state?.values.description}
      /&gt;
      &lt;button type="submit" disabled={isPending}&gt;
        {isPending ? 'Creating...' : 'Create Task'}
      &lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>React는 오류를 반환할 때도 동작이 완료된 후 폼의 제어되지 않은 필드를 리셋합니다. 사용자가 입력한 것을 유지하기 위해 각 입력은 <code>defaultValue</code>을 통해 반환된 값을 읽습니다. React docs에서 동작한 후 보존 양식 값을 참고하세요. 제목은 <code>aria-required</code> 대신 <code>required</code>를 사용하므로 빈 또는 백스페이스 전용 제목은 서버에 도달하고 브라우저에 의해 차단되는 대신 유효 오류를 보여줍니다. <a href="https://react.dev/reference/react-dom/components/form#preserve-form-values-after-an-action">↗ Preserving form values after an Action</a></p>
<p>대화 상자가 <code>CreateTaskForm</code>을 마운트하면 React는 양식의 동작 상태를 무시합니다. 저장하거나 해치가 신선한 양식을 시작한 후 대화 상자를 다시 엽니다.</p>
<p><code>useActionState</code>는 전환으로 동작을 실행하므로, 대화상자는 열려있고 <code>createTask</code>가 실행되는 동안 <code>true</code>로 유지됩니다. 이 전환의 자동 부분이 아닌, <code>startTransition</code> 내부에서 <code>CreateTaskForm</code> 호출 <code>successAction</code>을 호출합니다. <a href="#/docs/app/guides/interactive-apps#handle-pending-feedback-internally">Step 3</a>의 <code>changeAction</code>로, prop이 전환 내부에서 실행되는 <code>Action</code> suffix 신호.</p>
<p>그 장소에 포장하면 React는 새로 고침된 Board Update와 대화 상자를 닫습니다.()는 <code>createTask</code> 내부에 트리거하므로 새로운 작업이 현재 대화를 닫습니다. 그 외에, 대화는 먼저 닫고, 보드는 프레임을 나중에 업데이트합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>React의 이 제한은 <code>await</code> 이후의 상태 업데이트를 전환하지 않습니다. <code>startTransition</code>의 포스트 <code>await</code> 상태 업데이트를 고정 할 때까지 권장된 작업입니다. <a href="https://react.dev/reference/react/useTransition#react-doesnt-treat-my-state-update-after-await-as-a-transition">↗ React doesn't treat my state update after await as a transition</a></p>
</blockquote>
<p>성공 활동은 또한 토스트와 같은 부작용이 속합니다. <code>taskCreatedAction</code>은 <code>createTask</code>가 성공한 후만 실행되므로 실패한 검증을 위해 절대 불을 잃지 않습니다.</p>
<p>버튼 텍스트는 이제 "Creating..."로 변경하고 제출에 디엠. 성공적인 저장 후, 대화 상자가 닫습니다. 새로운 작업은 보드에 나타납니다. 토스트가 작업을 확인합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>동반자 앱은 상태, 우선, 할당, 라벨 픽업을 modal에 추가합니다. 숨겨진 입력은 각 피커의 React 상태를 제출합니다. 피커 선택은 유효성 오류를 생존하고 <code>CreateTaskForm</code>의 언마운트가 될 때 재설정됩니다.</p>
</blockquote>
<h3 id="step-7-signal-pending-deletion-to-a-parent">단계 7: 부모에게 신호 권유 탈수</h3>
<p>각 댓글 카드에는 서버의 코멘트를 제거하는 삭제 버튼이 있으며, 다음 렌더링 후 목록에서 주석이 사라집니다.</p>
<p>클릭과 렌더링 사이에, 카드는 여전히 오래된 데이터를 보여줍니다. 목록 자체는 종료 제거를 표시 할 수 없습니다, 그래서 신호는 버튼에서 온.</p>
<p>이 단계는 단계 3에서 <code>data-pending</code> CSS 후크를 재사용하지만 <code>useTransition</code>에서 <code>isPending</code> 대신 <code>useOptimistic(false)</code>에서 구동합니다.</p>
<p>여기서 Server Function은 직접 호출됩니다.</p>
<pre data-lang='tsx title="features/task/components/delete-button.tsx"'><code>'use client'

import { Trash2 } from 'lucide-react'
import { deleteComment } from '@/features/task/task-actions'

export function DeleteButton({ commentId }) {
  return (
    &lt;button
      onClick={() =&gt; deleteComment(commentId)}
      aria-label="Delete comment"
    &gt;
      &lt;Trash2 className="size-3" /&gt;
    &lt;/button&gt;
  )
}</code></pre>
<p>이 버전으로, 코멘트는 다음 서버 렌더링 때까지 완전히 볼 수 있습니다.</p>
<p><code>&lt;form&gt;</code>의 동작을 감싸고 <code>useOptimistic(false)</code>로 뚫린 상태를 추적하고 <code>data-pending</code> 속성을 통해 노출합니다. <code>deleteAction</code> prop로 동작을 받아들이기 때문에 부모의 의견 카드는 CSS로 반응할 수 있습니다.</p>
<pre data-lang='tsx title="features/task/components/delete-button.tsx"'><code>'use client'

import { useOptimistic } from 'react'
import { Trash2 } from 'lucide-react'

export function DeleteButton({
  deleteAction,
}: {
  deleteAction: () =&gt; void | Promise&lt;void&gt;
}) {
  const [isPending, setIsPending] = useOptimistic(false)

  return (
    &lt;form
      action={async () =&gt; {
        setIsPending(true)
        await deleteAction()
      }}
    &gt;
      &lt;button
        type="submit"
        disabled={isPending}
        data-pending={isPending ? '' : undefined}
        aria-label="Delete comment"
      &gt;
        &lt;Trash2 className="size-3" /&gt;
      &lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>부모의 의견 카드는 Tailwind의 <code>has-data-pending:</code> 변형을 사용하여 <code>data-pending</code> 속성을 설정할 때 스스로 퇴색합니다. 단추는 삭제가 종료될 때 알고 있는 유일한 성분입니다, 그래서 CSS 속성으로 국가를 발사하는 것은 주 또는 실을 꿰는 콜백 없이 어떤 조상 dim 자체를 시킬 수 있습니다:</p>
<pre data-lang='tsx title="features/task/components/comment-card.tsx"'><code>&lt;div className="rounded-lg px-3 transition-all has-data-pending:opacity-30"&gt;
  {/* comment content */}
  {deleteAction &amp;&amp; &lt;DeleteButton deleteAction={deleteAction} /&gt;}
&lt;/div&gt;</code></pre>
<p>부모 서버 컴포넌트는 <code>DeleteButton</code> 재사용 가능한 코멘트 ID에 Server Function을 바인딩합니다.</p>
<pre data-lang='tsx title="features/task/components/comment-section.tsx"'><code>&lt;CommentCard
  comment={comment}
  deleteAction={
    comment.userName === 'You'
      ? deleteComment.bind(null, comment.id)
      : undefined
  }
/&gt;</code></pre>
<p>이제 카드는 30 %의 불투명으로 클릭 등록을 시작합니다. 서버가 확인되면 다음 렌더링이 도착하면 목록에서 카드가 운하됩니다.</p>
<h3 id="step-8-make-repeat-navigation-instant">단계 8: 반복 항법 즉시 만드십시오</h3>
<p>모든 패턴은 지금까지 단일 상호 작용을 부드럽게합니다. 읽는 것과 같은 읽는 것은 다시 읽습니다. 읽을 수 있는 읽을 수 있고 실제 요청으로 읽을 수 있는 것은 브라우저로 데이터 모델을 이동하지 않고 틈새를 닫습니다. <a href="#/docs/app/getting-started/caching">↗ 캐싱</a> <a href="#/docs/app/guides/prefetching">↗ prefetching</a></p>
<p>이 단계는 다음에서 소개된 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">캐시 컴포넌트</a>를 사용합니다.js 16. 단계 1 통해 7 작업 없이. 캐시 컴포넌트를 사용하지 않는 경우, 캐시 컴포넌트 없이 캐싱을 참조하십시오. <a href="#/docs/app/guides/caching-without-cache-components">↗ Caching without Cache Components</a></p>
<p><code>next.config.ts</code>에서 사용 가능:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<p>Cache 컴포넌트는 모든 경로에서 사전 검증을 적용, 이 단계에서 단지 하나의. 쿠키(), 헤더(), SearchParams 외 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a> 외의 요청 데이터를 읽는 경로는 이제 1단계 처리를 우선적으로 차단하고 필요로 합니다. 기존 앱에서 설정하려면, 캐시 컴포넌트에 마이그레이션을 참조하십시오. <a href="#/docs/app/guides/migrating-to-cache-components">↗ 캐시 컴포넌트로 이전</a></p>
<h4 id="cache-reusable-reads">Cache 재사용 가능한 읽기</h4>
<p>각 서버 읽기에 대해 요청을 통해 재사용되어야하며 각 쓰기가 정확하게 유효하지 않을 수 있는지 물어보십시오. 작업은 캐시가 충분히 안정적이며 명확한 per-id 태그가 있습니다.</p>
<pre data-lang='ts title="features/task/task-queries.ts"'><code>import { cacheLife, cacheTag } from 'next/cache'
import { getTaskById } from '@/lib/db'

export async function getTask(id: string) {
  'use cache'
  cacheLife('hours')
  cacheTag('tasks', \`task-\${id}\`)

  return getTaskById(id)
}</code></pre>
<p>per-id tag <code>task-\${id}</code>은 단일 작업이 자신의 핸들을 제공합니다. 더 넓은 <code>tasks</code> 태그는 목록을 커버합니다. 캐시 스코핑을위한 캐싱 가이드를 참조하십시오 (<code>'use cache: private'</code>, <code>'use cache: remote'</code>), 캐시 수명 및 태그 패턴. <a href="#/docs/app/getting-started/caching">↗ Caching guide</a></p>
<h4 id="invalidate-from-mutations">mutations에서 유효하지 않음</h4>
<p><a href="#/docs/app/api-reference/functions/refresh">refresh()</a>은 동적 작업을 재시작하지만 장소에 캐시 된 항목을 나타낸다. 태그에 대한 <a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>로 교체 각 쓰기 터치:</p>
<pre data-lang='ts title="features/task/task-actions.ts"'><code>'use server'

import { updateTag } from 'next/cache'
import { updateTaskStatus } from '@/lib/db'

export async function updateStatus(taskId: string, newStatus: Status) {
  const updated = await updateTaskStatus(taskId, newStatus)
  if (!updated) {
    return { success: false as const, error: 'Task no longer exists' }
  }

  updateTag('tasks')
  updateTag(\`task-\${taskId}\`)
  return { success: true as const, status: newStatus }
}</code></pre>
<p>모든 서버 기능은 동일한 모양을 따릅니다: 쓰기를 달리고, 그 후에 변화하는 캐시드 읽음을 위한 <code>updateTag</code>를 부르십시오. 동적인 읽음은 유효하지 않다는 것을, 그래서 그 mutations를 위해 <code>refresh()</code>를 이용합니다.</p>
<p>이 데모에서, 코멘트 스레드는 리더가 현재 토론을 기대하기 때문에 역동적 인 유지 페이지. 코멘트를 추가하거나 삭제 <code>refresh()</code>, 이는 현재 경로에 대한 동적 댓글을 다시 실행하고 작업 캐시를 남겨. 태그 패턴, 시간 기반 재검증, 그리고 경로 핸들러에서 주문된 유효성에 대한 재검증 가이드를 참조하십시오. <a href="#/docs/app/getting-started/revalidating">↗ Revalidating guide</a></p>
<h4 id="prefetch-the-destination-with-the-real-request">실제 요청으로 목적지를 미리 치를 수 있습니다.</h4>
<p><a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a> (Next.js 16.3 이상)에서 <code>&lt;Link&gt;</code>는 목적지의 앱 쉘을 미리 태우고 있습니다. 현재 사용자의 링크에서 공유되는 경로 출력. 쉘은 <code>params</code> 및 <code>searchParams</code>가 링크 별이기 때문에 <a href="#/docs/app/glossary#url-data">URL 데이터</a>를 포함하지 않습니다. <code>prefetch={true}</code>로 링크가 미리 표시된 링크로 클릭한 URL 데이터를 해결하기 위해: <a href="#/docs/app/glossary#app-shell">↗ App Shell</a> <a href="#/docs/app/guides/optimizing-prefetching">↗ per-link prefetching</a></p>
<pre data-lang='tsx title="features/task/components/task-card.tsx"'><code>&lt;Link href={\`/task/\${id}\`} prefetch={true}&gt;
  {/* … */}
&lt;/Link&gt;</code></pre>
<p>퍼 링크 프리 칭은 사용자가 다음을 필요로 할 가능성이있는 URL 별 작업이있을 때 가장 가치입니다.  전에 미리 읽힌 출력 재사용 가능 및 클라이언트 캐시에서 태그가 유효하다; 동적 읽기는 클릭하기 전에 여전히 해결 될 수 있지만, 각 prefetch는 실제 서버 작업을 수행 할 수 있습니다. 동반자 앱에서 작업 카드는 보기로 스크롤하여 세부 페이지를 미리 표를 미리 표를 표를 붙입니다. 따라서 사용자가 클릭한 시간으로 즉시 페인트합니다. <a href="#/docs/app/glossary#client-cache">↗ Client Cache</a></p>
<h2 id="next-steps">다음 단계</h2>
<p>이 가이드의 패턴은 원시의 손이 결합합니다.</p>
<table>
<thead>
<tr>
<th>Situation</th>
<th>제품 정보</th>
</tr>
</thead>
<tbody><tr>
<td>느린 데이터는 페이지 차단 없이 스트림해야 합니다.</td>
<td><a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a></td>
</tr>
<tr>
<td>async 작업이 실행되는 동안 값이 업데이트되어야 합니다.</td>
<td><a href="https://react.dev/reference/react/useOptimistic"><code>useOptimistic</code></a></td>
</tr>
<tr>
<td>Async 작업은 국가, 오류 처리, 또는 조정 UI 업데이트 필요</td>
<td><a href="https://react.dev/reference/react/useTransition"><code>useTransition</code></a></td>
</tr>
<tr>
<td>양식은 보류, 리셋 및 결과 상태 필요</td>
<td><a href="https://react.dev/reference/react/useActionState"><code>useActionState</code></a></td>
</tr>
<tr>
<td>조상은 다른 곳에서 일하는 동안 주를 보아야한다.</td>
<td><a href="https://react.dev/reference/react-dom/components/form#props">data-pending</a> 속성은 CSS로 스타일링</td>
</tr>
<tr>
<td>재사용 가능한 읽기는 요청에 따라 살아야하며 쓰기 후 신선하게 유지해야 합니다.</td>
<td><a href="#/docs/app/api-reference/directives/use-cache">'use cache'</a> <a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>, <a href="#/docs/app/api-reference/functions/updateTag">updateTag</a> 또는 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>에 의해 재검증</td>
</tr>
<tr>
<td>대화형 앱의 페이지 사이 탐색은 즉시 느껴야 합니다.</td>
<td><a href="#/docs/app/api-reference/components/link">&lt;Link&gt;</a>은 <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a>과 사전 흠뻑 빠르며 <code>prefetch={true}</code>를 통해 URL 데이터에 따라 내용에 따라 사전 링크를 뽑아 줍니다. <a href="#/docs/app/guides/optimizing-prefetching">↗ per-link prefetching</a></td>
</tr>
</tbody></table>
<p>대부분의 패턴은 두 개 이상의 조합입니다. 원시적 인 적합을 위해 도달하면 해결됩니다.</p>
<p>관련 가이드</p>
<ul>
<li>직접 브라우저 fetching에 대한 클라이언트 측 데이터 fetching, Server Component의 초기 데이터를 제공, 클라이언트 캐시 조정 <a href="#/docs/app/guides/client-side-data-fetching">↗ 클라이언트에서 데이터 가져오기</a></li>
<li>로딩 경계 및 <code>&lt;Suspense&gt;</code> 패턴에 대한 <a href="#/docs/app/guides/streaming">스트리밍</a></li>
<li>Navigation for validating that 내비게이션은 즉시 유지됩니다. <a href="#/docs/app/guides/instant-navigation">↗ Instant Navigation</a></li>
<li>국가 변경에 대한 전환 <a href="#/docs/app/guides/view-transitions">↗ View Transitions</a></li>
<li>공유-reducer <code>useOptimistic</code> 예제의 단일 페이지 애플리케이션은 클라이언트 및 서버 목록 업데이트를 동기화합니다. <a href="#/docs/app/guides/single-page-applications#mutating-data-with-server-actions">↗ Single-page applications</a></li>
</ul>
<p>이 가이드에서 사용되는 API에 대해 자세히 알아보세요.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/refresh">새로 고침</a>: 새로 고침 기능을 위한 API 참고.</li>
<li>캐시를 사용: 다음에.js 애플리케이션에서 데이터를 캐시하는 "<a href="#/docs/app/api-reference/directives/use-cache">use cache</a>" 지시어를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>: Next.js 애플리케이션에서 캐시 유효성을 관리하기 위해 cacheTag 함수를 사용하는 방법을 알아보세요.</li>
<li><a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>: updateTag 함수에 대한 API 참조.</li>
</ul>
`,
  en: `<p>When a user interaction requires server-side work, the result is not available immediately. Network requests take an unknown amount of time to complete and may succeed or fail. While waiting, the client should provide feedback and respond to those states. Otherwise, users are left looking at stale data and may wonder whether anything is happening.</p>
<p>This guide adds responsive feedback to a task management app called <em>Taskboard</em>. Each step handles a different kind of pending work, from streaming slow reads to confirming mutations before the server responds.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The patterns in this guide also improve <a href="https://web.dev/articles/vitals">Core Web Vitals</a>. Streaming with <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> lowers <a href="https://web.dev/articles/fcp">FCP</a> and <a href="https://web.dev/articles/lcp">LCP</a> by letting the shell paint while slow reads finish. Optimistic UI and transitions lower <a href="https://web.dev/articles/inp">INP</a> by keeping the click frame fast. Prefetching the next route makes FCP, LCP, and INP on the destination page near-instant. These patterns help, but they don't replace the usual INP work: shipping less client JavaScript and avoiding blocking roundtrips during interactions.</p>
</blockquote>
<h2 id="example">Example</h2>
<p>The patterns build in order: stream slow data behind loading boundaries, add an instant priority toggle, build a reusable filter with a callback prop, show comments before they're confirmed, move cards between columns on drop, manage form lifecycle in a create dialog, and signal pending deletion to a parent. The final step caches the reusable reads so navigations stay instant.</p>
<p>The companion <a href="https://async-react-demo.labs.vercel.dev">Taskboard demo</a> (<a href="https://github.com/nextjs/async-react-demo">source</a>) lets you see each pattern from this guide in action.</p>
<p>The app is organized by feature. Everything for the task domain (queries, Server Functions, and components) lives under <code>features/task/</code>. Shared UI primitives live in <code>components/ui/</code>, and pages in <code>app/</code> compose feature components. The file paths throughout this guide follow that structure.</p>
<p>The starting point is a Server Component app that reads tasks and comments from a database, with no <a href="#/docs/app/guides/streaming"><code>&lt;Suspense&gt;</code></a> boundaries and no caching. Client Components call <a href="#/docs/app/getting-started/mutating-data">Server Functions</a> to mutate that data. After each mutation, the Server Function calls <a href="#/docs/app/api-reference/functions/refresh"><code>refresh()</code></a> so the server re-renders with fresh data:</p>
<pre data-lang='ts title="features/task/task-actions.ts"'><code>'use server'

import { refresh } from 'next/cache'
import { PRIORITY_CYCLE } from '@/lib/data'
import { getTaskById, updateTaskPriority } from '@/lib/db'

export async function cyclePriority(taskId: string) {
  const task = await getTaskById(taskId)
  if (!task) return null
  const newPriority = PRIORITY_CYCLE[task.priority]
  await updateTaskPriority(taskId, newPriority)
  refresh()
  return newPriority
}</code></pre>
<h3 id="step-1-stream-slow-data-with-suspense">Step 1: Stream slow data with Suspense</h3>
<p>The task detail page reads the task and its comments. When both are awaited at the top of the page component, the whole page blocks until the slowest read resolves.</p>
<pre data-lang='tsx title="app/task/[id]/page.tsx"'><code>import { getTask } from '@/features/task/task-queries'
import { TaskDetail } from '@/features/task/components/task-detail'
import { CommentSection } from '@/features/task/components/comment-section'

export default async function TaskPage({ params }) {
  const { id } = await params
  const task = await getTask(id)

  return (
    &lt;div&gt;
      &lt;TaskDetail task={task} /&gt;
      &lt;CommentSection taskId={id} /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>With this version, nothing renders until <code>getTask</code> resolves, and the comments read starts only after that.</p>
<p>Split the reads into separate components, pass each one a promise, and wrap them in <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a>. The page becomes synchronous, returns the shell immediately, and the server streams each section in as its data resolves:</p>
<pre data-lang='tsx title="app/task/[id]/page.tsx"'><code>import { Suspense } from 'react'
import {
  TaskDetail,
  TaskDetailSkeleton,
} from '@/features/task/components/task-detail'
import {
  CommentSection,
  CommentSectionSkeleton,
} from '@/features/task/components/comment-section'

export default function TaskPage({ params }) {
  return (
    &lt;div&gt;
      &lt;Suspense fallback={&lt;TaskDetailSkeleton /&gt;}&gt;
        {params.then(({ id }) =&gt; (
          &lt;&gt;
            &lt;TaskDetail id={id} /&gt;
            &lt;Suspense fallback={&lt;CommentSectionSkeleton /&gt;}&gt;
              &lt;CommentSection taskId={id} /&gt;
            &lt;/Suspense&gt;
          &lt;/&gt;
        ))}
      &lt;/Suspense&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>Each section component awaits its own data:</p>
<pre data-lang='tsx title="features/task/components/task-detail.tsx"'><code>export async function TaskDetail({ id }) {
  const task = await getTask(id)
  return &lt;TaskHeader task={task} /&gt;
}</code></pre>
<p>Calling <code>params.then()</code> inline in JSX keeps the page synchronous. The outer <code>&lt;Suspense&gt;</code> covers the params resolution and the task detail read. Once <code>TaskDetail</code> resolves, React reveals the task header and the nested <code>&lt;Suspense&gt;</code> boundary, which shows <code>CommentSectionSkeleton</code> while comments load.</p>
<p>The page shell now paints immediately, the task header streams in when <code>getTask</code> resolves, and the comments section follows when <code>getComments</code> resolves.</p>
<p>For more on streaming patterns, see the <a href="#/docs/app/guides/streaming">Streaming</a> guide.</p>
<h3 id="step-2-respond-instantly-to-a-toggle">Step 2: Respond instantly to a toggle</h3>
<p>Each task card has a priority indicator that cycles through low, medium, and high on click.</p>
<p>The button renders the <code>priority</code> prop from the server. Calling a Server Function starts the mutation, but it doesn't change that prop in the current render.</p>
<p>Here the Server Function is called directly:</p>
<pre data-lang='tsx title="features/task/components/task-card.tsx"'><code>'use client'

import { cyclePriority } from '@/features/task/task-actions'

export function TaskCard({ id, priority }) {
  return (
    &lt;button onClick={() =&gt; cyclePriority(id)} className={priorityDot[priority]}&gt;
      {priority}
    &lt;/button&gt;
  )
}</code></pre>
<p>If you click the dot, the Server Function runs, but the button keeps rendering the old <code>priority</code> prop until the next server render arrives.</p>
<p>Replace the direct call with <a href="https://react.dev/reference/react/useOptimistic"><code>useOptimistic</code></a> and <a href="https://react.dev/reference/react/useTransition"><code>useTransition</code></a>. <code>useOptimistic</code> provides a value to render in place of the stale prop, and <code>useTransition</code> runs the Server Function as part of a transition. The optimistic value applies for as long as that transition is pending:</p>
<pre data-lang='tsx title="features/task/components/task-card.tsx"'><code>'use client'

import { useOptimistic, useTransition } from 'react'
import { cyclePriority } from '@/features/task/task-actions'
import { PRIORITY_CYCLE } from '@/lib/data'

export function TaskCard({ id, priority }) {
  const [optimisticPriority, setOptimisticPriority] = useOptimistic(priority)
  const [, startTransition] = useTransition()

  function handlePriority() {
    startTransition(async () =&gt; {
      setOptimisticPriority(PRIORITY_CYCLE[optimisticPriority])
      await cyclePriority(id)
    })
  }

  return (
    &lt;button
      onClick={handlePriority}
      className={priorityDot[optimisticPriority]}
    &gt;
      {optimisticPriority}
    &lt;/button&gt;
  )
}</code></pre>
<p>The <code>setOptimisticPriority</code> call updates the UI on the current frame with the next value in the cycle. Reading from <code>optimisticPriority</code> instead of the prop means rapid double-clicks cycle correctly rather than reading a stale closure value.</p>
<p>When the transition ends and fresh data arrives, the optimistic value reverts to the new server-rendered prop. If the Server Function inside <code>useTransition</code> throws, the error is forwarded to the nearest <a href="#/docs/app/api-reference/file-conventions/error">error boundary</a> without a manual <code>try</code>/<code>catch</code>.</p>
<p>The color now changes the moment the mouse lifts. Clicking again cycles to the next value without waiting for the first mutation to finish.</p>
<h3 id="step-3-filter-with-pending-feedback">Step 3: Filter with pending feedback</h3>
<p>The board has label filter chips (Design, Frontend, Backend). Clicking a chip updates a query param to filter the task list.</p>
<p>The selected filter comes from the URL. Calling <code>router.push()</code> starts a client navigation, and the server re-renders the board with the new search params. Until that navigation completes, the page keeps rendering the old URL state.</p>
<p>Here <code>router.push()</code> is called directly:</p>
<pre data-lang='tsx title="features/task/components/label-filter.tsx"'><code>'use client'

import { useRouter, useSearchParams } from 'next/navigation'

export function LabelFilter() {
  const router = useRouter()
  const searchParams = useSearchParams()

  function handleFilter(value: string | null) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) params.set('label', value)
    else params.delete('label')
    router.push(\`/?\${params.toString()}\`)
  }

  // ...render chips with onClick={handleFilter}
}</code></pre>
<p>With this version, <code>router.push()</code> starts the navigation, but there's no local pending state. The chip keeps rendering the old URL value, and the board gives no sign that a new server render is loading.</p>
<p>Separate the filter into two components. <code>LabelFilter</code> owns the query string update and passes the navigation callback to a reusable <code>ChipGroup</code>, which handles all the pending feedback:</p>
<pre data-lang='tsx title="features/task/components/label-filter.tsx"'><code>'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { ChipGroup } from '@/components/ui/chip-group'

const labels = [
  { label: 'Design', value: 'design' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
]

export function LabelFilter() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const current = searchParams.get('label') ?? null

  function filterAction(value: string | null) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set('label', value)
    } else {
      params.delete('label')
    }
    router.push(\`/?\${params.toString()}\`)
  }

  return (
    &lt;ChipGroup items={labels} value={current} changeAction={filterAction} /&gt;
  )
}</code></pre>
<p><code>LabelFilter</code> decides where the app navigates and holds no pending state of its own.</p>
<h4 id="handle-pending-feedback-internally">Handle pending feedback internally</h4>
<p><code>ChipGroup</code> accepts a <code>changeAction</code> prop and calls it inside its own <code>startTransition</code>. It uses two <code>useOptimistic</code> hooks: one for the selected chip, and one for the <code>data-pending</code> attribute that ancestor components can style against:</p>
<pre data-lang='tsx title="components/ui/chip-group.tsx"'><code>'use client'

import { startTransition, useOptimistic } from 'react'

export function ChipGroup({ items, value, changeAction }) {
  const [optimisticValue, setOptimisticValue] = useOptimistic(value)
  const [isPending, setIsPending] = useOptimistic(false)

  function handleClick(newValue) {
    startTransition(async () =&gt; {
      setOptimisticValue(newValue)
      setIsPending(true)
      await changeAction(newValue)
    })
  }

  return (
    &lt;div className="flex gap-1.5" data-pending={isPending ? '' : undefined}&gt;
      {items.map((item) =&gt; (
        &lt;button
          key={item.value}
          onClick={() =&gt;
            handleClick(item.value === optimisticValue ? null : item.value)
          }
          className={item.value === optimisticValue ? 'active' : ''}
        &gt;
          {item.label}
        &lt;/button&gt;
      ))}
    &lt;/div&gt;
  )
}</code></pre>
<p>The consumer passes a callback (<code>changeAction</code>), and the design component runs it inside a transition. By convention, props named <code>action</code> or suffixed with <code>Action</code> signal this behavior. See <a href="https://react.dev/reference/react/useTransition#exposing-action-props-from-components">Exposing <code>action</code> props from components</a> in the React docs for this pattern.</p>
<p>The <code>data-pending</code> attribute on the <code>ChipGroup</code> root element lets ancestor components react through CSS without any coordination. The board on the home page uses <code>group-has-data-pending:opacity-50</code> to dim while the transition runs, without replacing the board with a skeleton. Because <code>ChipGroup</code> renders inside the <code>group</code> element, the attribute is available to any ancestor for styling.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>group-has-data-pending:</code> and <code>has-data-pending:</code> compile to the CSS <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/:has"><code>:has()</code></a> selector, which the browser re-evaluates over the anchored subtree whenever <code>data-pending</code> toggles. That stays cheap here because the board toggles it only twice per filter, and dragging (Step 5) deliberately skips it. Reach for client state instead when a broad <code>:has()</code> anchor toggles on a high-frequency interaction like dragging or scrolling, where repeated recalculation over a large subtree adds up.</p>
</blockquote>
<p>The "Frontend" chip now highlights on the current frame. The board dims while the filtered data loads, then updates with the filtered tasks.</p>
<h3 id="step-4-add-comments-with-instant-feedback">Step 4: Add comments with instant feedback</h3>
<p>The task detail page has a comment section. Submitting a comment writes new data on the server, but a server component renders the persisted list, so it can't include the new comment until the next server render arrives.</p>
<p>Here a comment form uses controlled state for the input and calls the Server Function directly:</p>
<pre data-lang='tsx title="features/task/components/comment-form.tsx"'><code>'use client'

import { useState } from 'react'
import { addComment } from '@/features/task/task-actions'

export function CommentForm({ taskId }) {
  const [content, setContent] = useState('')

  async function handleSubmit() {
    if (!content.trim()) return
    await addComment(taskId, content)
    setContent('')
  }

  return (
    &lt;div&gt;
      &lt;input
        value={content}
        onChange={(e) =&gt; setContent(e.target.value)}
        placeholder="Write a comment..."
      /&gt;
      &lt;button onClick={handleSubmit}&gt;Send&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>With this version, the Server Function runs on submit, but the input stays filled and the list doesn't change until the server responds.</p>
<p>Split the comment list into two parts. A server component renders the persisted comments, and a client component tracks only the <strong>pending</strong> comments using <code>useOptimistic([])</code> with an empty initial array. When the transition completes and a new render arrives with fresh data, the pending list resets to empty and the real comment appears in the server-rendered list:</p>
<pre data-lang='tsx title="features/task/components/optimistic-comments.tsx"'><code>'use client'

import { useOptimistic, useRef } from 'react'
import { addComment } from '@/features/task/task-actions'
import { CommentCard } from './comment-card'

export function OptimisticComments({ taskId }) {
  const [pendingComments, setPendingComments] = useOptimistic([])
  const formRef = useRef(null)

  return (
    &lt;&gt;
      &lt;form
        ref={formRef}
        action={async (formData) =&gt; {
          const content = formData.get('content')?.trim()
          if (!content) return
          formRef.current?.reset()

          const id = crypto.randomUUID()
          setPendingComments((current) =&gt; [
            {
              id,
              content,
              userName: 'You',
              createdAt: new Date().toISOString(),
            },
            ...current,
          ])

          await addComment(taskId, content)
        }}
      &gt;
        &lt;input name="content" placeholder="Write a comment..." required /&gt;
        &lt;button type="submit"&gt;Send&lt;/button&gt;
      &lt;/form&gt;
      {pendingComments.map((comment) =&gt; (
        &lt;CommentCard key={comment.id} comment={comment} pending /&gt;
      ))}
    &lt;/&gt;
  )
}</code></pre>
<p>Three things happen on submit:</p>
<ol>
<li><code>formRef.current?.reset()</code> clears the input through direct DOM manipulation. Inside a transition, <a href="https://react.dev/reference/react/useState"><code>useState</code></a> setters are deferred until the transition completes, but <code>useOptimistic</code> setters and direct DOM calls like <code>formRef.reset()</code> apply on the current frame.</li>
<li><code>setPendingComments</code> adds the new comment to the pending list with a client-generated UUID.</li>
<li>The form <code>action</code> runs the handler inside a transition.</li>
</ol>
<p>The server component renders the real list alongside it:</p>
<pre data-lang='tsx title="features/task/components/comment-section.tsx"'><code>import { getComments } from '@/features/task/task-queries'
import { CommentCard } from './comment-card'
import { OptimisticComments } from './optimistic-comments'

async function CommentSection({ taskId }) {
  const comments = await getComments(taskId)

  return (
    &lt;div&gt;
      &lt;OptimisticComments taskId={taskId} /&gt;
      {comments.map((comment) =&gt; (
        &lt;CommentCard key={comment.id} comment={comment} /&gt;
      ))}
    &lt;/div&gt;
  )
}</code></pre>
<p>The input now clears on submit and a faded comment card appears at the top of the list. When the server confirms, the faded card disappears and the real comment takes its place in the server-rendered list.</p>
<h3 id="step-5-move-cards-between-columns">Step 5: Move cards between columns</h3>
<p>The board has three columns: Todo, In Progress, and Done. Each column renders tasks from the server-provided <code>tasks</code> prop.</p>
<p>Dropping a card starts a Server Function that writes the new status. The <code>tasks</code> prop doesn't change until the next server render arrives, so the client needs a temporary task list for the pending move.</p>
<p>Here the Server Function is called on drop:</p>
<pre data-lang='tsx title="features/task/components/board.tsx"'><code>'use client'

import { use } from 'react'
import { updateStatus } from '@/features/task/task-actions'

export function Board({ tasksPromise }) {
  const tasks = use(tasksPromise)

  function handleDrop(targetStatus, taskId) {
    updateStatus(taskId, targetStatus)
  }

  // ...render columns from tasks
}</code></pre>
<p>The component receives a promise from the parent server component (see Step 1's <code>&lt;Suspense&gt;</code> boundary) and unwraps it with <a href="https://react.dev/reference/react/use"><code>use</code></a>. With this version, a card dragged from "Todo" to "In Progress" stays in the old column while the server processes the update, then jumps to the new column after the response arrives.</p>
<p>Add <code>useOptimistic</code> with a reducer to remap the card's status on the current frame. The reducer receives the full task list and an action describing which card moved where:</p>
<pre data-lang='tsx title="features/task/components/board.tsx"'><code>'use client'

import { startTransition, use, useOptimistic } from 'react'
import { toast } from 'sonner'
import { updateStatus } from '@/features/task/task-actions'

export function Board({ tasksPromise }) {
  const tasks = use(tasksPromise)
  const [optimisticTasks, moveTask] = useOptimistic(
    tasks,
    (currentTasks, action: { taskId: string; status: Status }) =&gt;
      currentTasks.map((t) =&gt;
        t.id === action.taskId ? { ...t, status: action.status } : t
      )
  )

  function handleDrop(targetStatus, taskId) {
    startTransition(async () =&gt; {
      moveTask({ taskId, status: targetStatus })
      const result = await updateStatus(taskId, targetStatus)
      if (!result.success) toast.error(result.error)
    })
  }

  return (
    &lt;div className="grid grid-cols-3 gap-4"&gt;
      {columns.map((col) =&gt; (
        &lt;Column
          key={col.status}
          tasks={optimisticTasks.filter((t) =&gt; t.status === col.status)}
          onDrop={(taskId) =&gt; handleDrop(col.status, taskId)}
        /&gt;
      ))}
    &lt;/div&gt;
  )
}</code></pre>
<p>The reducer maps over the task list and updates the status of the dragged card, leaving the rest unchanged. If a background refresh arrives mid-drag, for example from polling or another user's mutation, React re-runs the reducer with the updated base data so the optimistic move sits on top of fresh data. The Server Function returns an error result when the task no longer exists, which the client displays in a toast.</p>
<p>This step uses the standalone <code>startTransition</code> instead of <code>useTransition</code> because the hook's <code>isPending</code> would trigger the board fade from Step 3. The optimistic move already covers the visual feedback, so no pending indicator is needed. If the Server Function returns an expected error, the card reverts. Unexpected errors are forwarded to the nearest <a href="#/docs/app/getting-started/error-handling">error boundary</a>.</p>
<p>A card dragged from "Todo" to "In Progress" now lands in the target column the moment you release.</p>
<h3 id="step-6-manage-form-lifecycle">Step 6: Manage form lifecycle</h3>
<p>The board has a "New Task" button that opens a create dialog. The form action creates the task on the server, then refreshes the board. The examples use a <code>Dialog</code> component that accepts <code>open</code> and <code>onOpenChange</code> and unmounts its content on close, as the <a href="https://github.com/nextjs/async-react-demo/blob/main/src/components/ui/dialog.tsx">Taskboard dialog</a> does.</p>
<p>The dialog coordinates three pieces of client state while the action is pending: the submit button, the field values, and whether the dialog is open. <a href="https://react.dev/reference/react/useActionState"><code>useActionState</code></a> handles all three.</p>
<p>Here a form manages submission state manually and calls the Server Function in an <code>onSubmit</code> handler:</p>
<pre data-lang='tsx title="features/task/components/create-task-modal.tsx"'><code>'use client'

import { useState } from 'react'
import { createTask } from '@/features/task/task-actions'

export function CreateTaskModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const title = formData.get('title')
    if (!title.trim()) return

    setIsSubmitting(true)
    await createTask(formData)
    setIsSubmitting(false)
    setIsOpen(false)
  }

  return (
    &lt;Dialog open={isOpen} onOpenChange={setIsOpen}&gt;
      &lt;form onSubmit={handleSubmit}&gt;
        &lt;input name="title" placeholder="Task title..." required /&gt;
        &lt;button type="submit" disabled={isSubmitting}&gt;
          {isSubmitting ? 'Creating...' : 'Create Task'}
        &lt;/button&gt;
      &lt;/form&gt;
    &lt;/Dialog&gt;
  )
}</code></pre>
<p>With this version, the submit handler runs, but two separate <code>useState</code> calls manage the pending state. The dialog closes before the board shows the new task, because <code>setIsOpen(false)</code> fires outside of a transition.</p>
<p><code>useActionState</code> handles all three concerns: <code>isPending</code> for the button, the returned state for the fields, and a wrap around the dialog close.</p>
<p>First, move validation into the Server Function. When validation fails, <code>createTask</code> returns the field errors together with the submitted text:</p>
<pre data-lang='ts title="features/task/task-actions.ts"'><code>'use server'

import { z } from 'zod'
import { refresh } from 'next/cache'
import { insertTask } from '@/lib/db'

const createTaskSchema = z.object({
  title: z.string().trim().min(1, 'Title is required'),
  description: z.string().optional().default(''),
})

export async function createTask(formData: FormData) {
  const title = String(formData.get('title') ?? '')
  const description = String(formData.get('description') ?? '')
  const parsed = createTaskSchema.safeParse({ title, description })
  if (!parsed.success) {
    return {
      success: false as const,
      values: { title, description },
      errors: z.flattenError(parsed.error).fieldErrors,
    }
  }

  await insertTask(parsed.data)
  refresh()
  return { success: true as const }
}</code></pre>
<p>Then render the form in its own component inside the dialog, and pass what should happen on success as a <code>successAction</code> prop:</p>
<pre data-lang='tsx title="features/task/components/create-task-modal.tsx"'><code>'use client'

import { useActionState, startTransition, useState } from 'react'
import { toast } from 'sonner'
import { createTask } from '@/features/task/task-actions'

export function CreateTaskModal() {
  const [isOpen, setIsOpen] = useState(false)

  function taskCreatedAction() {
    setIsOpen(false)
    toast.success('Task created')
  }

  return (
    &lt;Dialog open={isOpen} onOpenChange={setIsOpen}&gt;
      &lt;CreateTaskForm successAction={taskCreatedAction} /&gt;
    &lt;/Dialog&gt;
  )
}

function CreateTaskForm({ successAction }) {
  const [state, formAction, isPending] = useActionState(
    async (_prev, formData) =&gt; {
      const result = await createTask(formData)
      if (!result.success) return result

      startTransition(successAction)
      return null
    },
    null
  )
  const titleError = state?.errors.title?.[0]

  return (
    &lt;form action={formAction}&gt;
      &lt;input
        name="title"
        placeholder="Task title..."
        defaultValue={state?.values.title}
        aria-required="true"
        aria-invalid={titleError ? true : undefined}
      /&gt;
      {titleError &amp;&amp; &lt;p role="alert"&gt;{titleError}&lt;/p&gt;}
      &lt;input
        name="description"
        placeholder="Describe the task..."
        defaultValue={state?.values.description}
      /&gt;
      &lt;button type="submit" disabled={isPending}&gt;
        {isPending ? 'Creating...' : 'Create Task'}
      &lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>React resets the form's uncontrolled fields after the action completes, even when it returns an error. To keep what the user typed, each input reads the returned values through <code>defaultValue</code>. See <a href="https://react.dev/reference/react-dom/components/form#preserve-form-values-after-an-action">Preserving form values after an Action</a> in the React docs. The title uses <code>aria-required</code> instead of <code>required</code>, so an empty or whitespace-only title reaches the server and shows the validation error instead of being blocked by the browser.</p>
<p>When the dialog unmounts <code>CreateTaskForm</code>, React discards the form's action state. Reopening the dialog after a save or dismissal starts a fresh form.</p>
<p><code>useActionState</code> runs the action as a transition, so the dialog stays open and <code>isPending</code> stays <code>true</code> while <code>createTask</code> runs. State updates after the <code>await</code> aren't automatically part of that transition, so <code>CreateTaskForm</code> calls <code>successAction</code> inside <code>startTransition</code>. As with <code>changeAction</code> in <a href="#/docs/app/guides/interactive-apps#handle-pending-feedback-internally">Step 3</a>, the <code>Action</code> suffix signals that the prop runs inside a transition.</p>
<p>With that wrap in place, React batches the dialog close with the board update that <code>refresh()</code> triggers inside <code>createTask</code>, so the new task appears at the moment the dialog closes. Without it, the dialog closes first and the board updates a frame later.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This limitation is documented in React under <a href="https://react.dev/reference/react/useTransition#react-doesnt-treat-my-state-update-after-await-as-a-transition">React doesn't treat my state update after <code>await</code> as a transition</a>. Until it's fixed, wrapping post-<code>await</code> state updates in <code>startTransition</code> is the recommended workaround.</p>
</blockquote>
<p>The success action is also where side effects like toasts belong. <code>taskCreatedAction</code> runs only after <code>createTask</code> succeeds, so the toast never fires for a failed validation.</p>
<p>The button text now changes to "Creating..." and dims on submit. After a successful save, the dialog closes, the new task appears on the board, and a toast confirms the action.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The companion app adds status, priority, assignee, and label pickers to the modal. Hidden inputs submit each picker's React state. The picker choices survive a validation error and reset when <code>CreateTaskForm</code> unmounts.</p>
</blockquote>
<h3 id="step-7-signal-pending-deletion-to-a-parent">Step 7: Signal pending deletion to a parent</h3>
<p>Each comment card has a delete button that removes the comment on the server, and the comment disappears from the list after the next render.</p>
<p>Between the click and that render, the card still shows the old data. The list itself can't show the pending removal, so the signal has to come from the button.</p>
<p>This step reuses the <code>data-pending</code> CSS hook from Step 3, but drives it from <code>useOptimistic(false)</code> instead of the <code>isPending</code> from <code>useTransition</code>.</p>
<p>Here the Server Function is called directly:</p>
<pre data-lang='tsx title="features/task/components/delete-button.tsx"'><code>'use client'

import { Trash2 } from 'lucide-react'
import { deleteComment } from '@/features/task/task-actions'

export function DeleteButton({ commentId }) {
  return (
    &lt;button
      onClick={() =&gt; deleteComment(commentId)}
      aria-label="Delete comment"
    &gt;
      &lt;Trash2 className="size-3" /&gt;
    &lt;/button&gt;
  )
}</code></pre>
<p>With this version, the comment stays fully visible until the next server render.</p>
<p>Wrap the action in a <code>&lt;form&gt;</code>, track pending state with <code>useOptimistic(false)</code>, and expose it through a <code>data-pending</code> attribute. Accept the action as a <code>deleteAction</code> prop so the parent comment card can react with CSS:</p>
<pre data-lang='tsx title="features/task/components/delete-button.tsx"'><code>'use client'

import { useOptimistic } from 'react'
import { Trash2 } from 'lucide-react'

export function DeleteButton({
  deleteAction,
}: {
  deleteAction: () =&gt; void | Promise&lt;void&gt;
}) {
  const [isPending, setIsPending] = useOptimistic(false)

  return (
    &lt;form
      action={async () =&gt; {
        setIsPending(true)
        await deleteAction()
      }}
    &gt;
      &lt;button
        type="submit"
        disabled={isPending}
        data-pending={isPending ? '' : undefined}
        aria-label="Delete comment"
      &gt;
        &lt;Trash2 className="size-3" /&gt;
      &lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>The parent comment card uses Tailwind's <code>has-data-pending:</code> variant to fade itself when any descendant sets the <code>data-pending</code> attribute. The button is the only component that knows when deletion is pending, so exposing that state as a CSS attribute lets any ancestor dim itself without lifting state or threading callbacks:</p>
<pre data-lang='tsx title="features/task/components/comment-card.tsx"'><code>&lt;div className="rounded-lg px-3 transition-all has-data-pending:opacity-30"&gt;
  {/* comment content */}
  {deleteAction &amp;&amp; &lt;DeleteButton deleteAction={deleteAction} /&gt;}
&lt;/div&gt;</code></pre>
<p>The parent server component binds the Server Function to the comment ID, which keeps <code>DeleteButton</code> reusable:</p>
<pre data-lang='tsx title="features/task/components/comment-section.tsx"'><code>&lt;CommentCard
  comment={comment}
  deleteAction={
    comment.userName === 'You'
      ? deleteComment.bind(null, comment.id)
      : undefined
  }
/&gt;</code></pre>
<p>The card now fades to 30% opacity the moment the click registers. When the server confirms and the next render arrives, the card unmounts from the list.</p>
<h3 id="step-8-make-repeat-navigation-instant">Step 8: Make repeat navigation instant</h3>
<p>Every pattern so far smooths a single interaction. Across navigations, the same reads rerun and the same fallbacks paint again. <a href="#/docs/app/getting-started/caching">Caching</a> the reusable reads and <a href="#/docs/app/guides/prefetching">prefetching</a> them with the real request closes that gap without moving the data model into the browser.</p>
<p>This step uses <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a>, introduced in Next.js 16. Steps 1 through 7 work without it. If you aren't using Cache Components, see <a href="#/docs/app/guides/caching-without-cache-components">Caching without Cache Components</a>.</p>
<p>Enable it in <code>next.config.ts</code>:</p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig</code></pre>
<p>Enabling Cache Components applies prerender validation across every route, not just the ones in this step. A route that reads request data such as <code>cookies()</code>, <code>headers()</code>, or <code>searchParams</code> outside <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> now blocks prerendering and needs the Step 1 treatment. To turn it on in an existing app, see <a href="#/docs/app/guides/migrating-to-cache-components">Migrating to Cache Components</a>.</p>
<h4 id="cache-reusable-reads">Cache reusable reads</h4>
<p>For each server read, ask whether it should be reused across requests and whether each write can invalidate it precisely. A task is stable enough to cache and has a clear per-id tag:</p>
<pre data-lang='ts title="features/task/task-queries.ts"'><code>import { cacheLife, cacheTag } from 'next/cache'
import { getTaskById } from '@/lib/db'

export async function getTask(id: string) {
  'use cache'
  cacheLife('hours')
  cacheTag('tasks', \`task-\${id}\`)

  return getTaskById(id)
}</code></pre>
<p>The per-id tag <code>task-\${id}</code> gives a single task its own handle. The broader <code>tasks</code> tag covers the list. See the <a href="#/docs/app/getting-started/caching">Caching guide</a> for cache scoping (<code>'use cache: private'</code>, <code>'use cache: remote'</code>), cache lifetimes, and tag patterns.</p>
<h4 id="invalidate-from-mutations">Invalidate from mutations</h4>
<p><a href="#/docs/app/api-reference/functions/refresh"><code>refresh()</code></a> reruns dynamic work but leaves cached entries in place. Replace it with <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a> for the tags each write touched:</p>
<pre data-lang='ts title="features/task/task-actions.ts"'><code>'use server'

import { updateTag } from 'next/cache'
import { updateTaskStatus } from '@/lib/db'

export async function updateStatus(taskId: string, newStatus: Status) {
  const updated = await updateTaskStatus(taskId, newStatus)
  if (!updated) {
    return { success: false as const, error: 'Task no longer exists' }
  }

  updateTag('tasks')
  updateTag(\`task-\${taskId}\`)
  return { success: true as const, status: newStatus }
}</code></pre>
<p>Every Server Function follows the same shape: run the write, then call <code>updateTag</code> for the cached reads that changed. Dynamic reads do not have tags to invalidate, so use <code>refresh()</code> for those mutations.</p>
<p>In this demo, the comment thread stays dynamic because readers expect the current discussion to update immediately on the open task page. Adding or deleting a comment calls <code>refresh()</code>, which reruns the dynamic comment read for the current route while leaving the task caches in place. See the <a href="#/docs/app/getting-started/revalidating">Revalidating guide</a> for tag patterns, time-based revalidation, and on-demand invalidation from route handlers.</p>
<h4 id="prefetch-the-destination-with-the-real-request">Prefetch the destination with the real request</h4>
<p>Under <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a> (Next.js 16.3 and later), <code>&lt;Link&gt;</code> prefetches the destination's <a href="#/docs/app/glossary#app-shell">App Shell</a>: the route output that is shared across links for the current user. The shell does not include <a href="#/docs/app/glossary#url-data">URL data</a>, because <code>params</code> and <code>searchParams</code> are link-specific. Opt the link into <a href="#/docs/app/guides/optimizing-prefetching">per-link prefetching</a> with <code>prefetch={true}</code> to resolve that URL data ahead of the click:</p>
<pre data-lang='tsx title="features/task/components/task-card.tsx"'><code>&lt;Link href={\`/task/\${id}\`} prefetch={true}&gt;
  {/* … */}
&lt;/Link&gt;</code></pre>
<p>Per-link prefetching is most valuable when the destination has URL-specific work that users are likely to need next. Cached reads make the prefetched output reusable and tag-invalidatable in the <a href="#/docs/app/glossary#client-cache">Client Cache</a>; dynamic reads can still resolve before the click, but each prefetch can do real server work. In the companion app, the task cards prefetch the detail page as they scroll into view, so it paints instantly by the time the user clicks.</p>
<h2 id="next-steps">Next steps</h2>
<p>The patterns in this guide combine a handful of primitives:</p>
<table>
<thead>
<tr>
<th>Situation</th>
<th>Use</th>
</tr>
</thead>
<tbody><tr>
<td>Slow data should stream in without blocking the page</td>
<td><a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a></td>
</tr>
<tr>
<td>A value should update while async work runs</td>
<td><a href="https://react.dev/reference/react/useOptimistic"><code>useOptimistic</code></a></td>
</tr>
<tr>
<td>Async work needs pending state, error handling, or coordinated UI updates</td>
<td><a href="https://react.dev/reference/react/useTransition"><code>useTransition</code></a></td>
</tr>
<tr>
<td>A form needs pending, reset, and result state</td>
<td><a href="https://react.dev/reference/react/useActionState"><code>useActionState</code></a></td>
</tr>
<tr>
<td>An ancestor should show pending state for work happening elsewhere</td>
<td><a href="https://react.dev/reference/react-dom/components/form#props"><code>data-pending</code></a> attribute styled with CSS</td>
</tr>
<tr>
<td>Reusable reads should survive across requests and stay fresh after writes</td>
<td><a href="#/docs/app/api-reference/directives/use-cache"><code>'use cache'</code></a> with <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag</code></a>, revalidated by <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a> or <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a></td>
</tr>
<tr>
<td>Navigation between pages of an interactive app should feel instant</td>
<td><a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code></a> prefetching with <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a>, and <a href="#/docs/app/guides/optimizing-prefetching">per-link prefetching</a> via <code>prefetch={true}</code> for content that depends on URL data</td>
</tr>
</tbody></table>
<p>Most patterns mix two or more of these. Reach for whichever primitive fits the constraint you're solving.</p>
<p>Related guides:</p>
<ul>
<li><a href="#/docs/app/guides/client-side-data-fetching">Client-side data fetching</a> for direct browser fetching, providing initial data from a Server Component, and client cache coordination</li>
<li><a href="#/docs/app/guides/streaming">Streaming</a> for loading boundaries and <code>&lt;Suspense&gt;</code> patterns</li>
<li><a href="#/docs/app/guides/instant-navigation">Instant Navigation</a> for validating that navigations stay instant</li>
<li><a href="#/docs/app/guides/view-transitions">View Transitions</a> for animating state changes</li>
<li><a href="#/docs/app/guides/single-page-applications#mutating-data-with-server-actions">Single-page applications</a> for a shared-reducer <code>useOptimistic</code> example that keeps client and server list updates in sync</li>
</ul>
<p>Learn more about the APIs used in this guide.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/refresh">refresh</a>: API Reference for the refresh function.</li>
<li><a href="#/docs/app/api-reference/directives/use-cache">use cache</a>: Learn how to use the "use cache" directive to cache data in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a>: Learn how to use the cacheTag function to manage cache invalidation in your Next.js application.</li>
<li><a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>: API Reference for the updateTag function.</li>
</ul>
`
})
