registerDocument("/docs/app/api-reference/directives/use-server", {
  ko: `<p><code>use server</code> 지시어는 서버 측에서 실행할 함수 또는 파일을 지정합니다. 파일의 모든 함수는 서버 측 또는 서버 함수로 함수를 표시하는 함수의 상단에 있는 서버 측, 또는 인라인으로 나타내는 파일의 상단에 사용될 수 있습니다. React 기능입니다. <a href="https://19.react.dev/reference/rsc/server-functions">↗ Server Function</a></p>
<p>Next.js-specific Server Action 동작을 위해 (response model, security, configuration, deploy), Server Actions 및 Mutations를 참조하십시오. <a href="#/docs/app/guides/server-actions">↗ 서버 액션과 데이터 변경</a></p>
<blockquote>
<p>알아 두기</p>
<p><a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>는 지시어를 적용하지 않습니다. 그래서 <code>use server</code>은 프록시에 영향을 미치지 않습니다. 프록시가 가져올 때 다른 서버 함수는 일반 함수로 실행됩니다. <a href="#/docs/app/api-reference/directives">↗ directive transforms</a></p>
</blockquote>
<h2 id="using-use-server-at-the-top-of-a-file"><code>use server</code> 파일을 상단에 사용</h2>
<p>다음 예제는 상단의 <code>use server</code> 지시어를 가진 파일을 보여줍니다. 파일의 모든 기능은 서버에서 실행됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1} title="app/actions.ts"'><code>'use server'
import { db } from '@/lib/db' // Your database client
import { auth } from '@/lib/auth'

export async function createUser(data: { name: string; email: string }) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const user = await db.user.create({ data })
  return { id: user.id, name: user.name }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1} title="app/actions.js"'><code>'use server'
import { db } from '@/lib/db' // Your database client
import { auth } from '@/lib/auth'

export async function createUser(data) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const user = await db.user.create({ data })
  return { id: user.id, name: user.name }
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>use server</code>은 최고 수준의 파일로 실행시에 동기화 기능을 내보내는 유일한 파일입니다. 다른 값 내보내는 것은 잘못된 "<code>use server</code>"값 오류가 발생합니다. TypeScript <code>export type</code> 내보내기 및 재 내보내기, <code>export type { ActionResult } from './types'</code>와 같은 컴파일 중에 지워지고 허용됩니다. <a href="https://nextjs.org/docs/messages/invalid-use-server-value">↗ Invalid "use server" Value</a></p>
</blockquote>
<h3 id="using-server-functions-in-a-client-component">클라이언트 컴포넌트의 Server Functions 사용</h3>
<p>Server Functions를 클라이언트 컴포넌트에서 사용하려면, <code>use server</code> 지시어를 사용하여 전용 파일에서 Server Functions를 만들 필요가 있습니다. 이 서버 기능은 클라이언트와 서버 컴포넌트로 가져올 수 있으며 실행할 수 있습니다.</p>
<p><code>actions.ts</code>의 <code>fetchUsers</code> Server Function을 가지고 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1} title="app/actions.ts"'><code>'use server'
import { db } from '@/lib/db' // Your database client
import { auth } from '@/lib/auth'

export async function fetchUsers() {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const users = await db.user.findMany({
    select: { id: true, name: true, email: true },
  })
  return users
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1} title="app/actions.js"'><code>'use server'
import { db } from '@/lib/db' // Your database client
import { auth } from '@/lib/auth'

export async function fetchUsers() {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const users = await db.user.findMany({
    select: { id: true, name: true, email: true },
  })
  return users
}</code></pre>
<p>그런 다음 클라이언트 컴포넌트로 <code>fetchUsers</code> Server Function을 가져올 수 있으며 클라이언트 측에서 실행할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,2,5} title="app/components/my-button.tsx"'><code>'use client'
import { fetchUsers } from '../actions'

export default function MyButton() {
  return &lt;button onClick={() =&gt; fetchUsers()}&gt;Fetch Users&lt;/button&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,2,5} title="app/components/my-button.js"'><code>'use client'
import { fetchUsers } from '../actions'

export default function MyButton() {
  return &lt;button onClick={() =&gt; fetchUsers()}&gt;Fetch Users&lt;/button&gt;
}</code></pre>
<h2 id="using-use-server-inline"><code>use server</code> 인라인 사용</h2>
<p>다음 예에서 <code>use server</code>은 <a href="https://19.react.dev/reference/rsc/server-functions">Server Function</a>으로 표시하는 함수의 상단에 인라인으로 사용됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={9} title="app/posts/[id]/page.tsx"'><code>import { EditPost } from './edit-post'
import { revalidatePath } from 'next/cache'

export default async function PostPage({ params }: PageProps&lt;'/posts/[id]'&gt;) {
  const { id } = await params
  const post = await getPost(id)

  async function updatePost(formData: FormData) {
    'use server'
    // Verify auth before saving (e.g. inside savePost)
    await savePost(id, formData)
    revalidatePath(\`/posts/\${id}\`)
  }

  return &lt;EditPost updatePostAction={updatePost} post={post} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={9} title="app/posts/[id]/page.js"'><code>import { EditPost } from './edit-post'
import { revalidatePath } from 'next/cache'

export default async function PostPage({ params }) {
  const { id } = await params
  const post = await getPost(id)

  async function updatePost(formData) {
    'use server'
    // Verify auth before saving (e.g. inside savePost)
    await savePost(id, formData)
    revalidatePath(\`/posts/\${id}\`)
  }

  return &lt;EditPost updatePostAction={updatePost} post={post} /&gt;
}</code></pre>
<h2 id="security-considerations">보안 고려사항</h2>
<p>보안 primitives로 데이터 액세스 기능을 설계하십시오. 입력, 인증 및 인증 확인 및 인증 및 통화자가 필요한 것을 분석하십시오. Server Functions가 <a href="#/docs/app/guides/data-security#using-a-data-access-layer-for-mutations">Data Access Layer</a>에 delegate를 실행할 때, 이 보증은 한 곳에서 살며 일관된 적용을 받습니다.</p>
<h3 id="authentication-and-authorization">인증 및 승인</h3>
<p>항상 민감한 서버 측 작업을 수행하기 전에 사용자를 인증하고 승인합니다. 기능 매개 변수로 토큰을 수락하는 것보다 쿠키 또는 헤더로부터 인증 읽으십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,7,8,9,10} title="app/actions.ts"'><code>'use server'

import { db } from '@/lib/db' // Your database client
import { auth } from '@/lib/auth' // Your authentication library

export async function createUser(data: { name: string; email: string }) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  const newUser = await db.user.create({ data })
  return { id: newUser.id, name: newUser.name }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,7,8,9,10} title="app/actions.js"'><code>'use server'

import { db } from '@/lib/db' // Your database client
import { auth } from '@/lib/auth' // Your authentication library

export async function createUser(data) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  const newUser = await db.user.create({ data })
  return { id: newUser.id, name: newUser.name }
}</code></pre>
<h3 id="return-values">반환 값</h3>
<p>Server Function return 값은 클라이언트에게 직렬화되고 전송됩니다. 만 반환 데이터는 UI가 필요하며, raw database 레코드가 아닙니다. 자세한 내용은 Data Security Guide를 참조하십시오. <a href="#/docs/app/guides/data-security#controlling-return-values">↗ Data Security guide</a></p>
<h2 id="reference">레퍼런스</h2>
<p><code>use server</code>에 대한 자세한 내용은 React 문서를 참조하십시오. <a href="https://react.dev/reference/rsc/use-server">↗ React documentation</a></p>
`,
  en: `<p>The <code>use server</code> directive designates a function or file to be executed on the <strong>server side</strong>. It can be used at the top of a file to indicate that all functions in the file are server-side, or inline at the top of a function to mark the function as a <a href="https://19.react.dev/reference/rsc/server-functions">Server Function</a>. This is a React feature.</p>
<p>For Next.js-specific Server Action behaviors (response model, security, configuration, deployment), see <a href="#/docs/app/guides/server-actions">Server Actions and Mutations</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a> does not apply <a href="#/docs/app/api-reference/directives">directive transforms</a>, so <code>use server</code> has no effect in Proxy. A function that is a Server Function elsewhere in your application runs as an ordinary function when Proxy imports it.</p>
</blockquote>
<h2 id="using-use-server-at-the-top-of-a-file">Using <code>use server</code> at the top of a file</h2>
<p>The following example shows a file with a <code>use server</code> directive at the top. All functions in the file are executed on the server.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1} title="app/actions.ts"'><code>'use server'
import { db } from '@/lib/db' // Your database client
import { auth } from '@/lib/auth'

export async function createUser(data: { name: string; email: string }) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const user = await db.user.create({ data })
  return { id: user.id, name: user.name }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1} title="app/actions.js"'><code>'use server'
import { db } from '@/lib/db' // Your database client
import { auth } from '@/lib/auth'

export async function createUser(data) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const user = await db.user.create({ data })
  return { id: user.id, name: user.name }
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>A file with top-level <code>use server</code> can only export async functions at runtime. Exporting other values causes an <a href="https://nextjs.org/docs/messages/invalid-use-server-value">Invalid "use server" Value</a> error. TypeScript <code>export type</code> exports and re-exports, such as <code>export type { ActionResult } from './types'</code>, are erased during compilation and are allowed.</p>
</blockquote>
<h3 id="using-server-functions-in-a-client-component">Using Server Functions in a Client Component</h3>
<p>To use Server Functions in Client Components you need to create your Server Functions in a dedicated file using the <code>use server</code> directive at the top of the file. These Server Functions can then be imported into Client and Server Components and executed.</p>
<p>Assuming you have a <code>fetchUsers</code> Server Function in <code>actions.ts</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1} title="app/actions.ts"'><code>'use server'
import { db } from '@/lib/db' // Your database client
import { auth } from '@/lib/auth'

export async function fetchUsers() {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const users = await db.user.findMany({
    select: { id: true, name: true, email: true },
  })
  return users
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1} title="app/actions.js"'><code>'use server'
import { db } from '@/lib/db' // Your database client
import { auth } from '@/lib/auth'

export async function fetchUsers() {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }

  const users = await db.user.findMany({
    select: { id: true, name: true, email: true },
  })
  return users
}</code></pre>
<p>Then you can import the <code>fetchUsers</code> Server Function into a Client Component and execute it on the client-side.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,2,5} title="app/components/my-button.tsx"'><code>'use client'
import { fetchUsers } from '../actions'

export default function MyButton() {
  return &lt;button onClick={() =&gt; fetchUsers()}&gt;Fetch Users&lt;/button&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,2,5} title="app/components/my-button.js"'><code>'use client'
import { fetchUsers } from '../actions'

export default function MyButton() {
  return &lt;button onClick={() =&gt; fetchUsers()}&gt;Fetch Users&lt;/button&gt;
}</code></pre>
<h2 id="using-use-server-inline">Using <code>use server</code> inline</h2>
<p>In the following example, <code>use server</code> is used inline at the top of a function to mark it as a <a href="https://19.react.dev/reference/rsc/server-functions">Server Function</a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={9} title="app/posts/[id]/page.tsx"'><code>import { EditPost } from './edit-post'
import { revalidatePath } from 'next/cache'

export default async function PostPage({ params }: PageProps&lt;'/posts/[id]'&gt;) {
  const { id } = await params
  const post = await getPost(id)

  async function updatePost(formData: FormData) {
    'use server'
    // Verify auth before saving (e.g. inside savePost)
    await savePost(id, formData)
    revalidatePath(\`/posts/\${id}\`)
  }

  return &lt;EditPost updatePostAction={updatePost} post={post} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={9} title="app/posts/[id]/page.js"'><code>import { EditPost } from './edit-post'
import { revalidatePath } from 'next/cache'

export default async function PostPage({ params }) {
  const { id } = await params
  const post = await getPost(id)

  async function updatePost(formData) {
    'use server'
    // Verify auth before saving (e.g. inside savePost)
    await savePost(id, formData)
    revalidatePath(\`/posts/\${id}\`)
  }

  return &lt;EditPost updatePostAction={updatePost} post={post} /&gt;
}</code></pre>
<h2 id="security-considerations">Security considerations</h2>
<p>Design your data access functions as secure primitives: validate inputs, check authentication and authorization, and constrain return types to only what the caller needs. When Server Functions delegate to a <a href="#/docs/app/guides/data-security#using-a-data-access-layer-for-mutations">Data Access Layer</a>, these guarantees live in one place and apply consistently.</p>
<h3 id="authentication-and-authorization">Authentication and authorization</h3>
<p>Always authenticate and authorize users before performing sensitive server-side operations. Read authentication from cookies or headers rather than accepting tokens as function parameters.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,7,8,9,10} title="app/actions.ts"'><code>'use server'

import { db } from '@/lib/db' // Your database client
import { auth } from '@/lib/auth' // Your authentication library

export async function createUser(data: { name: string; email: string }) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  const newUser = await db.user.create({ data })
  return { id: newUser.id, name: newUser.name }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1,7,8,9,10} title="app/actions.js"'><code>'use server'

import { db } from '@/lib/db' // Your database client
import { auth } from '@/lib/auth' // Your authentication library

export async function createUser(data) {
  const session = await auth()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  const newUser = await db.user.create({ data })
  return { id: newUser.id, name: newUser.name }
}</code></pre>
<h3 id="return-values">Return values</h3>
<p>Server Function return values are serialized and sent to the client. Only return data the UI needs, not raw database records. See the <a href="#/docs/app/guides/data-security#controlling-return-values">Data Security guide</a> for more details.</p>
<h2 id="reference">Reference</h2>
<p>See the <a href="https://react.dev/reference/rsc/use-server">React documentation</a> for more information on <code>use server</code>.</p>
`
})
