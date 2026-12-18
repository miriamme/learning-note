registerDocument("/docs/app/guides/forms", {
  ko: `<p>React Server Actions는 서버에서 실행되는 <a href="https://react.dev/reference/rsc/server-functions">Server Functions</a>입니다. 서버 및 클라이언트 컴포넌트에 호출 할 수 있습니다 양식 제출을 처리. 이 가이드는 다음의 양식을 작성하는 방법을 통해 걸어 갑니다.js with Server Actions. 서버 행동 행동은 양식을 넘어 행동 (단일 왕복 응답, 순차적 인 파견, 보안, 배포), 서버 행동 및 뮤테이션을 참조하십시오. <a href="#/docs/app/guides/server-actions">↗ 서버 액션과 데이터 변경</a></p>
<blockquote>
<p><strong>Warning:</strong></p>
<p>항상 인증 및 인증은 각 서버 행동 내에서 인증, 양식이 정통 페이지에서만 렌더링되는 경우에도 인증 및 승인. 자세한 내용은 데이터 보안 가이드를 참조하십시오. <a href="#/docs/app/guides/authentication">↗ authentication and authorization</a> <a href="#/docs/app/guides/data-security">↗ Data Security guide</a></p>
</blockquote>
<h2 id="how-it-works">어떻게 작동 하는지</h2>
<p>React는 HTML <a href="https://developer.mozilla.org/docs/Web/HTML/Element/form">&lt;form&gt;</a> 요소를 확장하여 Server Actions를 <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form#action">action</a> 속성으로 호출할 수 있습니다.</p>
<p>형태에서 사용될 때, 기능은 <a href="https://developer.mozilla.org/docs/Web/API/FormData/FormData">FormData</a> 객체를 자동으로받습니다. 그런 다음 네이티브 <code>FormData</code> 방법을 사용하여 데이터를 추출 할 수 있습니다. <a href="https://developer.mozilla.org/en-US/docs/Web/API/FormData#instance_methods">↗ FormData methods</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/invoices/page.tsx"'><code>import { auth } from '@/lib/auth'

export default function Page() {
  async function createInvoice(formData: FormData) {
    'use server'

    const session = await auth()
    if (!session?.user) {
      throw new Error('Unauthorized')
    }

    const rawFormData = {
      customerId: formData.get('customerId'),
      amount: formData.get('amount'),
      status: formData.get('status'),
    }

    // mutate data
    // revalidate the cache
  }

  return &lt;form action={createInvoice}&gt;...&lt;/form&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/invoices/page.js"'><code>import { auth } from '@/lib/auth'

export default function Page() {
  async function createInvoice(formData) {
    'use server'

    const session = await auth()
    if (!session?.user) {
      throw new Error('Unauthorized')
    }

    const rawFormData = {
      customerId: formData.get('customerId'),
      amount: formData.get('amount'),
      status: formData.get('status'),
    }

    // mutate data
    // revalidate the cache
  }

  return &lt;form action={createInvoice}&gt;...&lt;/form&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>여러 필드를 가지고 작업 할 때 JavaScript의 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries">Object.fromEntries()</a>을 사용합니다. 예를 들어 <code>const rawFormData = Object.fromEntries(formData)</code>. 이 객체는 <code>$ACTION_</code>로 사전 설정된 추가 속성을 포함합니다.</p>
</blockquote>
<h2 id="passing-additional-arguments">추가 인수를 전달</h2>
<p>형식 필드 밖에서 JavaScript <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind">bind</a> 메소드를 사용하여 Server Function에 추가 인수를 전달할 수 있습니다. 예를 들어 <code>userId</code> 인수를 <code>updateUser</code> Server Function에 전달합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={6} title="app/client-component.tsx"'><code>'use client'

import { updateUser } from './actions'

export function UserProfile({ userId }: { userId: string }) {
  const updateUserWithId = updateUser.bind(null, userId)

  return (
    &lt;form action={updateUserWithId}&gt;
      &lt;input type="text" name="name" /&gt;
      &lt;button type="submit"&gt;Update User Name&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={6} title="app/client-component.js"'><code>'use client'

import { updateUser } from './actions'

export function UserProfile({ userId }) {
  const updateUserWithId = updateUser.bind(null, userId)

  return (
    &lt;form action={updateUserWithId}&gt;
      &lt;input type="text" name="name" /&gt;
      &lt;button type="submit"&gt;Update User Name&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>Server Function은 <code>userId</code>을 추가 인수로 받게 됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

export async function updateUser(userId: string, formData: FormData) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

export async function updateUser(userId, formData) {}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>변수는 형식의 숨겨진 입력 필드로 인수를 전달하는 것입니다 (예를 들어 <code>&lt;input type="hidden" name="userId" value={userId} /&gt;</code>). 그러나, 값은 렌더링 된 HTML의 일부가되고 인코딩되지 않습니다.</li>
<li><code>bind</code>은 Server 및 Client 컴포넌트 모두에서 작동하며 프로그레시브 향상을 지원합니다.</li>
</ul>
</blockquote>
<h2 id="form-validation">Form validation</h2>
<p>양식은 클라이언트 또는 서버에 유효하게 될 수 있습니다.</p>
<ul>
<li>클라이언트 측 유효성 검사를 위해, 당신은 기본 유효성 검사를 위해 <code>required</code>와 <code>type="email"</code> 같이 HTML 속성을 사용할 수 있습니다.</li>
<li>서버 측 유효성 검사를 위해 <a href="https://zod.dev/">Zod</a> 또는 <a href="https://valibot.dev/">Valibot</a>와 같은 스키마 검증 라이브러리를 사용하여 양식 필드를 검증할 수 있습니다. 예를 들어:</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { z } from 'zod'

const schema = z.object({
  email: z.string({
    invalid_type_error: 'Invalid Email',
  }),
})

export default async function createUser(formData: FormData) {
  const validatedFields = schema.safeParse({
    email: formData.get('email'),
  })

  // Return early if the form data is invalid
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  // Mutate data
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/actions.js"'><code>'use server'

import { z } from 'zod'

const schema = z.object({
  email: z.string({
    invalid_type_error: 'Invalid Email',
  }),
})

export default async function createUser(formData) {
  const validatedFields = schema.safeParse({
    email: formData.get('email'),
  })

  // Return early if the form data is invalid
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  // Mutate data
}</code></pre>
<h2 id="validation-errors">유효성 검사 오류</h2>
<p>유효성 검사 오류 또는 메시지를 표시하려면 <code>&lt;form&gt;</code>을 클라이언트 컴포넌트로 정의하고 React <a href="https://react.dev/reference/react/useActionState">useActionState</a>를 사용합니다.</p>
<p><code>useActionState</code>을 사용할 때 Server 함수 서명은 새로운 <code>prevState</code> 또는 <code>initialState</code> 매개 변수를 첫 번째 인수로 수신하는 것을 변경합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={5} title="app/actions.ts"'><code>'use server'

import { z } from 'zod'

export async function createUser(initialState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    email: formData.get('email'),
  })
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={7} title="app/actions.js"'><code>'use server'

import { z } from 'zod'

// ...

export async function createUser(initialState, formData) {
  const validatedFields = schema.safeParse({
    email: formData.get('email'),
  })
  // ...
}</code></pre>
<p><code>state</code> 객체를 기반으로 오류 메시지를 조건으로 렌더링 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={11,18-20} title="app/ui/signup.tsx"'><code>'use client'

import { useActionState } from 'react'
import { createUser } from '@/app/actions'

const initialState = {
  message: '',
}

export function Signup() {
  const [state, formAction, pending] = useActionState(createUser, initialState)

  return (
    &lt;form action={formAction}&gt;
      &lt;label htmlFor="email"&gt;Email&lt;/label&gt;
      &lt;input type="text" id="email" name="email" required /&gt;
      {/* ... */}
      &lt;p aria-live="polite"&gt;{state?.message}&lt;/p&gt;
      &lt;button disabled={pending}&gt;Sign up&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={11,18-20} title="app/ui/signup.js"'><code>'use client'

import { useActionState } from 'react'
import { createUser } from '@/app/actions'

const initialState = {
  message: '',
}

export function Signup() {
  const [state, formAction, pending] = useActionState(createUser, initialState)

  return (
    &lt;form action={formAction}&gt;
      &lt;label htmlFor="email"&gt;Email&lt;/label&gt;
      &lt;input type="text" id="email" name="email" required /&gt;
      {/* ... */}
      &lt;p aria-live="polite"&gt;{state?.message}&lt;/p&gt;
      &lt;button disabled={pending}&gt;Sign up&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>React는 동작이 완료된 후 제어되지 않은 필드를 재설정합니다. 제출된 값을 유지하려면, <code>state</code>에 반환하고 <a href="https://react.dev/reference/react/useActionState#displaying-validation-errors-and-preserving-form-values">useActionState</a>와 <a href="https://react.dev/reference/react-dom/components/form#preserve-form-values-after-an-action">&lt;form&gt;</a>의 React docs에 표시된 것처럼 각 필드의 <code>defaultValue</code>에 전달합니다. 더 큰 예제를 위해, 건물 대화형 앱 가이드에서 양식 라이프사이클을 관리하십시오. <a href="#/docs/app/guides/interactive-apps#step-6-manage-form-lifecycle">↗ Manage form lifecycle</a></p>
<h2 id="pending-states">Pending 상태</h2>
<p><a href="https://react.dev/reference/react/useActionState">useActionState</a> 후크는 <code>pending</code> 부울을 노출하여 로딩 표시기를 표시하거나 제출 버튼을 비활성화하는 데 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={7,12} title="app/ui/signup.tsx"'><code>'use client'

import { useActionState } from 'react'
import { createUser } from '@/app/actions'

export function Signup() {
  const [state, formAction, pending] = useActionState(createUser, initialState)

  return (
    &lt;form action={formAction}&gt;
      {/* Other form elements */}
      &lt;button disabled={pending}&gt;Sign up&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={7,12} title="app/ui/signup.js"'><code>'use client'

import { useActionState } from 'react'
import { createUser } from '@/app/actions'

export function Signup() {
  const [state, formAction, pending] = useActionState(createUser, initialState)

  return (
    &lt;form action={formAction}&gt;
      {/* Other form elements */}
      &lt;button disabled={pending}&gt;Sign up&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>또는 <a href="https://react.dev/reference/react-dom/hooks/useFormStatus">useFormStatus</a> Hook을 사용하여 동작이 실행되는 동안 로딩 표시기를 표시할 수 있습니다. 이 걸이를 사용할 때, 당신은 적재 지시자를 렌더링하기 위하여 분리되는 성분을 창조할 필요가 있을 것입니다. 예를 들어, 동작이 종료될 때 버튼을 비활성화하려면:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={6} title="app/ui/button.tsx"'><code>'use client'

import { useFormStatus } from 'react-dom'

export function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    &lt;button disabled={pending} type="submit"&gt;
      Sign Up
    &lt;/button&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={6} title="app/ui/button.js"'><code>'use client'

import { useFormStatus } from 'react-dom'

export function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    &lt;button disabled={pending} type="submit"&gt;
      Sign Up
    &lt;/button&gt;
  )
}</code></pre>
<p>다음 양식에 <code>SubmitButton</code> 컴포넌트를 배열 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/signup.tsx"'><code>import { SubmitButton } from './button'
import { createUser } from '@/app/actions'

export function Signup() {
  return (
    &lt;form action={createUser}&gt;
      {/* Other form elements */}
      &lt;SubmitButton /&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/signup.js"'><code>import { SubmitButton } from './button'
import { createUser } from '@/app/actions'

export function Signup() {
  return (
    &lt;form action={createUser}&gt;
      {/* Other form elements */}
      &lt;SubmitButton /&gt;
    &lt;/form&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>React 19, <code>useFormStatus</code>에서는 데이터, 방법, 행동과 같은 반환된 객체에 추가 키가 포함되어 있습니다. React 19,를 사용하지 않는 경우 <code>pending</code> 키만 사용할 수 있습니다.</p>
</blockquote>
<blockquote>
<p>알아 두기</p>
<p>실험 <a href="#/docs/app/guides/offline-support">useOffline</a> 구성을 사용하여 서버 동작은 네트워크가 반환될 때 연결 드롭이 종료되고 완료되면 서버 동작이 중단됩니다. 따라서 사용자는 제출을 잃지 않습니다.</p>
</blockquote>
<h2 id="optimistic-updates">Optimistic 업데이트</h2>
<p>React <a href="https://react.dev/reference/react/useOptimistic">useOptimistic</a> Hook을 사용하여 Server Function이 실행되기 전에 UI를 최적화하게 업데이트할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import { useOptimistic } from 'react'
import { send } from './actions'

type Message = {
  message: string
}

export function Thread({ messages }: { messages: Message[] }) {
  const [optimisticMessages, addOptimisticMessage] = useOptimistic&lt;
    Message[],
    string
  &gt;(messages, (state, newMessage) =&gt; [...state, { message: newMessage }])

  const formAction = async (formData: FormData) =&gt; {
    const message = formData.get('message') as string
    addOptimisticMessage(message)
    await send(message)
  }

  return (
    &lt;div&gt;
      {optimisticMessages.map((m, i) =&gt; (
        &lt;div key={i}&gt;{m.message}&lt;/div&gt;
      ))}
      &lt;form action={formAction}&gt;
        &lt;input type="text" name="message" /&gt;
        &lt;button type="submit"&gt;Send&lt;/button&gt;
      &lt;/form&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { useOptimistic } from 'react'
import { send } from './actions'

export function Thread({ messages }) {
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (state, newMessage) =&gt; [...state, { message: newMessage }]
  )

  const formAction = async (formData) =&gt; {
    const message = formData.get('message')
    addOptimisticMessage(message)
    await send(message)
  }

  return (
    &lt;div&gt;
      {optimisticMessages.map((m) =&gt; (
        &lt;div&gt;{m.message}&lt;/div&gt;
      ))}
      &lt;form action={formAction}&gt;
        &lt;input type="text" name="message" /&gt;
        &lt;button type="submit"&gt;Send&lt;/button&gt;
      &lt;/form&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="nested-form-elements">Nested 폼 엘리먼트</h2>
<p><code>&lt;button&gt;</code>, <code>&lt;input type="submit"&gt;</code>, <code>&lt;input type="image"&gt;</code>과 <code>&lt;input type="image"&gt;</code>과 같은 <code>&lt;form&gt;</code> 안에 배열된 요소에 있는 서버 동작을 호출할 수 있습니다. 이 요소는 <code>formAction</code> prop 또는 event handlers를 받아들입니다.</p>
<p>이 양식 내에서 여러 Server Actions를 호출 할 경우 유용합니다. 예를 들어, 게시에 게시하는 추가 게시물 초안을 저장하기위한 특정 <code>&lt;button&gt;</code> 요소를 만들 수 있습니다. 자세한 내용은 <a href="https://react.dev/reference/react-dom/components/form#handling-multiple-submission-types">React &lt;form&gt; docs</a>를 참조하십시오.</p>
<h2 id="programmatic-form-submission">Programmatic form 제출</h2>
<p><a href="https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/requestSubmit">requestSubmit()</a> 방법을 사용하여 형식 제출 프로그램을 트리거 할 수 있습니다. 예를 들어, 사용자가 <code>⌘</code> + <code>Enter</code> 키보드 단축키를 사용하여 양식을 제출하면 <code>onKeyDown</code> 이벤트를 듣을 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/entry.tsx"'><code>'use client'

export function Entry() {
  const handleKeyDown = (e: React.KeyboardEvent&lt;HTMLTextAreaElement&gt;) =&gt; {
    if (
      (e.ctrlKey || e.metaKey) &amp;&amp;
      (e.key === 'Enter' || e.key === 'NumpadEnter')
    ) {
      e.preventDefault()
      e.currentTarget.form?.requestSubmit()
    }
  }

  return (
    &lt;div&gt;
      &lt;textarea name="entry" rows={20} required onKeyDown={handleKeyDown} /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/entry.js"'><code>'use client'

export function Entry() {
  const handleKeyDown = (e) =&gt; {
    if (
      (e.ctrlKey || e.metaKey) &amp;&amp;
      (e.key === 'Enter' || e.key === 'NumpadEnter')
    ) {
      e.preventDefault()
      e.currentTarget.form?.requestSubmit()
    }
  }

  return (
    &lt;div&gt;
      &lt;textarea name="entry" rows={20} required onKeyDown={handleKeyDown} /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>이것은 Server Function을 호출 할 가장 가까운 <code>&lt;form&gt;</code> 조상의 제출을 트리거합니다.</p>
`,
  en: `<p>React Server Actions are <a href="https://react.dev/reference/rsc/server-functions">Server Functions</a> that execute on the server. They can be called in Server and Client Components to handle form submissions. This guide will walk you through how to create forms in Next.js with Server Actions. For Server Action behaviors beyond forms (single-roundtrip response, sequential dispatch, security, deployment), see <a href="#/docs/app/guides/server-actions">Server Actions and Mutations</a>.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p>Always verify <a href="#/docs/app/guides/authentication">authentication and authorization</a> inside each Server Action, even if the form is only rendered on an authenticated page. See the <a href="#/docs/app/guides/data-security">Data Security guide</a> for more details.</p>
</blockquote>
<h2 id="how-it-works">How it works</h2>
<p>React extends the HTML <a href="https://developer.mozilla.org/docs/Web/HTML/Element/form"><code>&lt;form&gt;</code></a> element to allow Server Actions to be invoked with the <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form#action"><code>action</code></a> attribute.</p>
<p>When used in a form, the function automatically receives the <a href="https://developer.mozilla.org/docs/Web/API/FormData/FormData"><code>FormData</code></a> object. You can then extract the data using the native <a href="https://developer.mozilla.org/en-US/docs/Web/API/FormData#instance_methods"><code>FormData</code> methods</a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/invoices/page.tsx"'><code>import { auth } from '@/lib/auth'

export default function Page() {
  async function createInvoice(formData: FormData) {
    'use server'

    const session = await auth()
    if (!session?.user) {
      throw new Error('Unauthorized')
    }

    const rawFormData = {
      customerId: formData.get('customerId'),
      amount: formData.get('amount'),
      status: formData.get('status'),
    }

    // mutate data
    // revalidate the cache
  }

  return &lt;form action={createInvoice}&gt;...&lt;/form&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/invoices/page.js"'><code>import { auth } from '@/lib/auth'

export default function Page() {
  async function createInvoice(formData) {
    'use server'

    const session = await auth()
    if (!session?.user) {
      throw new Error('Unauthorized')
    }

    const rawFormData = {
      customerId: formData.get('customerId'),
      amount: formData.get('amount'),
      status: formData.get('status'),
    }

    // mutate data
    // revalidate the cache
  }

  return &lt;form action={createInvoice}&gt;...&lt;/form&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When working with forms that have multiple fields, use JavaScript's <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries"><code>Object.fromEntries()</code></a>. For example: <code>const rawFormData = Object.fromEntries(formData)</code>. Note that this object will contain extra properties prefixed with <code>$ACTION_</code>.</p>
</blockquote>
<h2 id="passing-additional-arguments">Passing additional arguments</h2>
<p>Outside of form fields, you can pass additional arguments to a Server Function using the JavaScript <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind"><code>bind</code></a> method. For example, to pass the <code>userId</code> argument to the <code>updateUser</code> Server Function:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={6} title="app/client-component.tsx"'><code>'use client'

import { updateUser } from './actions'

export function UserProfile({ userId }: { userId: string }) {
  const updateUserWithId = updateUser.bind(null, userId)

  return (
    &lt;form action={updateUserWithId}&gt;
      &lt;input type="text" name="name" /&gt;
      &lt;button type="submit"&gt;Update User Name&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={6} title="app/client-component.js"'><code>'use client'

import { updateUser } from './actions'

export function UserProfile({ userId }) {
  const updateUserWithId = updateUser.bind(null, userId)

  return (
    &lt;form action={updateUserWithId}&gt;
      &lt;input type="text" name="name" /&gt;
      &lt;button type="submit"&gt;Update User Name&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>The Server Function will receive the <code>userId</code> as an additional argument:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

export async function updateUser(userId: string, formData: FormData) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

export async function updateUser(userId, formData) {}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>An alternative is to pass arguments as hidden input fields in the form (e.g. <code>&lt;input type="hidden" name="userId" value={userId} /&gt;</code>). However, the value will be part of the rendered HTML and will not be encoded.</li>
<li><code>bind</code> works in both Server and Client Components and supports progressive enhancement.</li>
</ul>
</blockquote>
<h2 id="form-validation">Form validation</h2>
<p>Forms can be validated on the client or server.</p>
<ul>
<li>For <strong>client-side validation</strong>, you can use the HTML attributes like <code>required</code> and <code>type="email"</code> for basic validation.</li>
<li>For <strong>server-side validation</strong>, you can use a schema validation library like <a href="https://zod.dev/">Zod</a> or <a href="https://valibot.dev/">Valibot</a> to validate the form fields. For example:</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { z } from 'zod'

const schema = z.object({
  email: z.string({
    invalid_type_error: 'Invalid Email',
  }),
})

export default async function createUser(formData: FormData) {
  const validatedFields = schema.safeParse({
    email: formData.get('email'),
  })

  // Return early if the form data is invalid
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  // Mutate data
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/actions.js"'><code>'use server'

import { z } from 'zod'

const schema = z.object({
  email: z.string({
    invalid_type_error: 'Invalid Email',
  }),
})

export default async function createUser(formData) {
  const validatedFields = schema.safeParse({
    email: formData.get('email'),
  })

  // Return early if the form data is invalid
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  // Mutate data
}</code></pre>
<h2 id="validation-errors">Validation errors</h2>
<p>To display validation errors or messages, turn the component that defines the <code>&lt;form&gt;</code> into a Client Component and use React <a href="https://react.dev/reference/react/useActionState"><code>useActionState</code></a>.</p>
<p>When using <code>useActionState</code>, the Server function signature will change to receive a new <code>prevState</code> or <code>initialState</code> parameter as its first argument.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={5} title="app/actions.ts"'><code>'use server'

import { z } from 'zod'

export async function createUser(initialState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    email: formData.get('email'),
  })
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={7} title="app/actions.js"'><code>'use server'

import { z } from 'zod'

// ...

export async function createUser(initialState, formData) {
  const validatedFields = schema.safeParse({
    email: formData.get('email'),
  })
  // ...
}</code></pre>
<p>You can then conditionally render the error message based on the <code>state</code> object.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={11,18-20} title="app/ui/signup.tsx"'><code>'use client'

import { useActionState } from 'react'
import { createUser } from '@/app/actions'

const initialState = {
  message: '',
}

export function Signup() {
  const [state, formAction, pending] = useActionState(createUser, initialState)

  return (
    &lt;form action={formAction}&gt;
      &lt;label htmlFor="email"&gt;Email&lt;/label&gt;
      &lt;input type="text" id="email" name="email" required /&gt;
      {/* ... */}
      &lt;p aria-live="polite"&gt;{state?.message}&lt;/p&gt;
      &lt;button disabled={pending}&gt;Sign up&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={11,18-20} title="app/ui/signup.js"'><code>'use client'

import { useActionState } from 'react'
import { createUser } from '@/app/actions'

const initialState = {
  message: '',
}

export function Signup() {
  const [state, formAction, pending] = useActionState(createUser, initialState)

  return (
    &lt;form action={formAction}&gt;
      &lt;label htmlFor="email"&gt;Email&lt;/label&gt;
      &lt;input type="text" id="email" name="email" required /&gt;
      {/* ... */}
      &lt;p aria-live="polite"&gt;{state?.message}&lt;/p&gt;
      &lt;button disabled={pending}&gt;Sign up&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>React resets uncontrolled fields after the action completes. To keep the submitted values, return them in <code>state</code> and pass them to each field's <code>defaultValue</code>, as shown in the React docs for <a href="https://react.dev/reference/react/useActionState#displaying-validation-errors-and-preserving-form-values"><code>useActionState</code></a> and <a href="https://react.dev/reference/react-dom/components/form#preserve-form-values-after-an-action"><code>&lt;form&gt;</code></a>. For a larger example, see <a href="#/docs/app/guides/interactive-apps#step-6-manage-form-lifecycle">Manage form lifecycle</a> in the Building interactive apps guide.</p>
<h2 id="pending-states">Pending states</h2>
<p>The <a href="https://react.dev/reference/react/useActionState"><code>useActionState</code></a> hook exposes a <code>pending</code> boolean that can be used to show a loading indicator or disable the submit button while the action is being executed.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={7,12} title="app/ui/signup.tsx"'><code>'use client'

import { useActionState } from 'react'
import { createUser } from '@/app/actions'

export function Signup() {
  const [state, formAction, pending] = useActionState(createUser, initialState)

  return (
    &lt;form action={formAction}&gt;
      {/* Other form elements */}
      &lt;button disabled={pending}&gt;Sign up&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={7,12} title="app/ui/signup.js"'><code>'use client'

import { useActionState } from 'react'
import { createUser } from '@/app/actions'

export function Signup() {
  const [state, formAction, pending] = useActionState(createUser, initialState)

  return (
    &lt;form action={formAction}&gt;
      {/* Other form elements */}
      &lt;button disabled={pending}&gt;Sign up&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>Alternatively, you can use the <a href="https://react.dev/reference/react-dom/hooks/useFormStatus"><code>useFormStatus</code></a> hook to show a loading indicator while the action is being executed. When using this hook, you'll need to create a separate component to render the loading indicator. For example, to disable the button when the action is pending:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={6} title="app/ui/button.tsx"'><code>'use client'

import { useFormStatus } from 'react-dom'

export function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    &lt;button disabled={pending} type="submit"&gt;
      Sign Up
    &lt;/button&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={6} title="app/ui/button.js"'><code>'use client'

import { useFormStatus } from 'react-dom'

export function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    &lt;button disabled={pending} type="submit"&gt;
      Sign Up
    &lt;/button&gt;
  )
}</code></pre>
<p>You can then nest the <code>SubmitButton</code> component inside the form:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/signup.tsx"'><code>import { SubmitButton } from './button'
import { createUser } from '@/app/actions'

export function Signup() {
  return (
    &lt;form action={createUser}&gt;
      {/* Other form elements */}
      &lt;SubmitButton /&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/signup.js"'><code>import { SubmitButton } from './button'
import { createUser } from '@/app/actions'

export function Signup() {
  return (
    &lt;form action={createUser}&gt;
      {/* Other form elements */}
      &lt;SubmitButton /&gt;
    &lt;/form&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>In React 19, <code>useFormStatus</code> includes additional keys on the returned object, like data, method, and action. If you are not using React 19, only the <code>pending</code> key is available.</p>
</blockquote>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>With the <strong>experimental</strong> <a href="#/docs/app/guides/offline-support"><code>useOffline</code></a> config enabled, a Server Action interrupted by a connectivity drop stays pending and completes when the network returns, so a user does not lose their submission.</p>
</blockquote>
<h2 id="optimistic-updates">Optimistic updates</h2>
<p>You can use the React <a href="https://react.dev/reference/react/useOptimistic"><code>useOptimistic</code></a> hook to optimistically update the UI before the Server Function finishes executing, rather than waiting for the response:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import { useOptimistic } from 'react'
import { send } from './actions'

type Message = {
  message: string
}

export function Thread({ messages }: { messages: Message[] }) {
  const [optimisticMessages, addOptimisticMessage] = useOptimistic&lt;
    Message[],
    string
  &gt;(messages, (state, newMessage) =&gt; [...state, { message: newMessage }])

  const formAction = async (formData: FormData) =&gt; {
    const message = formData.get('message') as string
    addOptimisticMessage(message)
    await send(message)
  }

  return (
    &lt;div&gt;
      {optimisticMessages.map((m, i) =&gt; (
        &lt;div key={i}&gt;{m.message}&lt;/div&gt;
      ))}
      &lt;form action={formAction}&gt;
        &lt;input type="text" name="message" /&gt;
        &lt;button type="submit"&gt;Send&lt;/button&gt;
      &lt;/form&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>'use client'

import { useOptimistic } from 'react'
import { send } from './actions'

export function Thread({ messages }) {
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (state, newMessage) =&gt; [...state, { message: newMessage }]
  )

  const formAction = async (formData) =&gt; {
    const message = formData.get('message')
    addOptimisticMessage(message)
    await send(message)
  }

  return (
    &lt;div&gt;
      {optimisticMessages.map((m) =&gt; (
        &lt;div&gt;{m.message}&lt;/div&gt;
      ))}
      &lt;form action={formAction}&gt;
        &lt;input type="text" name="message" /&gt;
        &lt;button type="submit"&gt;Send&lt;/button&gt;
      &lt;/form&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="nested-form-elements">Nested form elements</h2>
<p>You can call Server Actions in elements nested inside <code>&lt;form&gt;</code> such as <code>&lt;button&gt;</code>, <code>&lt;input type="submit"&gt;</code>, and <code>&lt;input type="image"&gt;</code>. These elements accept the <code>formAction</code> prop or event handlers.</p>
<p>This is useful in cases where you want to call multiple Server Actions within a form. For example, you can create a specific <code>&lt;button&gt;</code> element for saving a post draft in addition to publishing it. See the <a href="https://react.dev/reference/react-dom/components/form#handling-multiple-submission-types">React <code>&lt;form&gt;</code> docs</a> for more information.</p>
<h2 id="programmatic-form-submission">Programmatic form submission</h2>
<p>You can trigger a form submission programmatically using the <a href="https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/requestSubmit"><code>requestSubmit()</code></a> method. For example, when the user submits a form using the <code>⌘</code> + <code>Enter</code> keyboard shortcut, you can listen for the <code>onKeyDown</code> event:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/entry.tsx"'><code>'use client'

export function Entry() {
  const handleKeyDown = (e: React.KeyboardEvent&lt;HTMLTextAreaElement&gt;) =&gt; {
    if (
      (e.ctrlKey || e.metaKey) &amp;&amp;
      (e.key === 'Enter' || e.key === 'NumpadEnter')
    ) {
      e.preventDefault()
      e.currentTarget.form?.requestSubmit()
    }
  }

  return (
    &lt;div&gt;
      &lt;textarea name="entry" rows={20} required onKeyDown={handleKeyDown} /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/entry.js"'><code>'use client'

export function Entry() {
  const handleKeyDown = (e) =&gt; {
    if (
      (e.ctrlKey || e.metaKey) &amp;&amp;
      (e.key === 'Enter' || e.key === 'NumpadEnter')
    ) {
      e.preventDefault()
      e.currentTarget.form?.requestSubmit()
    }
  }

  return (
    &lt;div&gt;
      &lt;textarea name="entry" rows={20} required onKeyDown={handleKeyDown} /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>This will trigger the submission of the nearest <code>&lt;form&gt;</code> ancestor, which will invoke the Server Function.</p>
`
})
