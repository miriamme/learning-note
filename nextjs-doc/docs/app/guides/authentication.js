registerDocument("/docs/app/guides/authentication", {
  ko: `<p>인증은 애플리케이션의 데이터를 보호하는 데 중요합니다. 이 페이지는 auth를 구현하기 위해 React와 Next.js 기능을 통해 안내합니다.</p>
<p>시작하기 전에 프로세스를 세 가지 개념으로 깰 수 있습니다.</p>
<ol>
<li><a href="#/docs/app/guides/authentication#authentication">인증</a>: 사용자가 누구인지 그들이 말하는지 검증합니다. 사용자가 사용자의 ID와 비밀번호와 같은 무언가를 증명하는 데 필요한 사용자를 요구합니다.</li>
<li><a href="#/docs/app/guides/authentication#session-management">Session Management</a>: 요청을 통해 사용자의 오스틴 상태를 추적합니다.</li>
<li>권한: 경로와 데이터를 정의하여 사용자를 액세스할 수 있습니다. <a href="#/docs/app/guides/authentication#authorization">↗ Authorization</a></li>
</ol>
<p>이 다이어그램은 React와 Next.js 기능을 사용하여 인증 흐름을 보여줍니다.</p>
<p><img alt="Diagram showing the authentication flow with React and Next.js features" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/authentication-overview-new.png"/></p>
<p>이 페이지의 예는 기본적인 사용자 이름과 비밀번호 auth를 통해 교육 목적으로 걸어갑니다. 사용자 정의 오우스 솔루션을 구현할 수 있지만, 보안과 단순성을 위해 인증 라이브러리를 사용하는 것이 좋습니다. 이 제안은 인증, 세션 관리, 인증 및 권한뿐만 아니라 소셜 로그인, 멀티 팩터 인증 및 역할 기반 액세스 제어와 같은 추가 기능을 위한 내장 솔루션입니다. <a href="#/docs/app/guides/authentication#auth-libraries">Auth Libraries</a> 섹션에서 목록을 찾을 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Cache 컴포넌트가 활성화되어 세션 및 캐싱을 읽는 데 필요한 데이터를 따르십시오. Cache 컴포넌트와 인증 참조. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a> <a href="#/docs/app/guides/authentication-with-cache-components">↗ Authentication with Cache Components</a></p>
</blockquote>
<h2 id="authentication">인증</h2>
<h3 id="sign-up-and-login-functionality">Sign-up 및 로그인 기능</h3>
<p>React의 <a href="#/docs/app/getting-started/mutating-data">Server Actions</a>와 <code>useActionState</code>를 사용하여 <a href="https://react.dev/reference/react-dom/components/form">&lt;form&gt;</a> 엘리먼트를 사용하여 사용자 자격 증명, 검증된 양식 필드를 캡처하고 인증 제공자의 API 또는 데이터베이스를 호출할 수 있습니다.</p>
<p>Server Actions는 항상 서버에서 실행되므로 인증 논리를 처리하는 안전한 환경을 제공합니다.</p>
<p>Signup/login 기능을 구현하는 단계는 다음과 같습니다.</p>
<h4 id="1-capture-user-credentials">1. Capture 사용자 자격 증명</h4>
<p>사용자 자격 증명을 캡처하려면, 제출에 Server Action을 호출하는 양식을 작성합니다. 예를 들어, 사용자 이름, 이메일 및 암호를 수용하는 가입 양식 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/signup-form.tsx"'><code>import { signup } from '@/app/actions/auth'

export function SignupForm() {
  return (
    &lt;form action={signup}&gt;
      &lt;div&gt;
        &lt;label htmlFor="name"&gt;Name&lt;/label&gt;
        &lt;input id="name" name="name" placeholder="Name" /&gt;
      &lt;/div&gt;
      &lt;div&gt;
        &lt;label htmlFor="email"&gt;Email&lt;/label&gt;
        &lt;input id="email" name="email" type="email" placeholder="Email" /&gt;
      &lt;/div&gt;
      &lt;div&gt;
        &lt;label htmlFor="password"&gt;Password&lt;/label&gt;
        &lt;input id="password" name="password" type="password" /&gt;
      &lt;/div&gt;
      &lt;button type="submit"&gt;Sign Up&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/actions/auth.ts"'><code>export async function signup(formData: FormData) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/signup-form.js"'><code>import { signup } from '@/app/actions/auth'

export function SignupForm() {
  return (
    &lt;form action={signup}&gt;
      &lt;div&gt;
        &lt;label htmlFor="name"&gt;Name&lt;/label&gt;
        &lt;input id="name" name="name" placeholder="Name" /&gt;
      &lt;/div&gt;
      &lt;div&gt;
        &lt;label htmlFor="email"&gt;Email&lt;/label&gt;
        &lt;input id="email" name="email" type="email" placeholder="Email" /&gt;
      &lt;/div&gt;
      &lt;div&gt;
        &lt;label htmlFor="password"&gt;Password&lt;/label&gt;
        &lt;input id="password" name="password" type="password" /&gt;
      &lt;/div&gt;
      &lt;button type="submit"&gt;Sign Up&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/actions/auth.js"'><code>export async function signup(formData) {}</code></pre>
<h4 id="2-validate-form-fields-on-the-server">2. 서버에서 유효한 형태 분야</h4>
<p>서버에서 양식 필드를 검증하기 위해 Server Action을 사용하십시오. 인증 제공자가 양식 검증을 제공하지 않으면 <a href="https://zod.dev/">Zod</a>, <a href="https://valibot.dev/">Valibot</a> 또는 <a href="https://github.com/jquense/yup">Yup</a>과 같은 스키마 검증 라이브러리를 사용할 수 있습니다.</p>
<p>Zod를 예로 사용하여 적절한 오류 메시지로 양식 스키마를 정의 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/definitions.ts"'><code>import * as z from 'zod'

export const SignupFormSchema = z.object({
  name: z
    .string()
    .min(2, { error: 'Name must be at least 2 characters long.' })
    .trim(),
  email: z.email({ error: 'Please enter a valid email.' }).trim(),
  password: z
    .string()
    .min(8, { error: 'Be at least 8 characters long' })
    .regex(/[a-zA-Z]/, { error: 'Contain at least one letter.' })
    .regex(/[0-9]/, { error: 'Contain at least one number.' })
    .regex(/[^a-zA-Z0-9]/, {
      error: 'Contain at least one special character.',
    })
    .trim(),
})

export type FormState =
  | {
      errors?: {
        name?: string[]
        email?: string[]
        password?: string[]
      }
      message?: string
    }
  | undefined</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/definitions.js"'><code>import * as z from 'zod'

export const SignupFormSchema = z.object({
  name: z
    .string()
    .min(2, { error: 'Name must be at least 2 characters long.' })
    .trim(),
  email: z.email({ error: 'Please enter a valid email.' }).trim(),
  password: z
    .string()
    .min(8, { error: 'Be at least 8 characters long' })
    .regex(/[a-zA-Z]/, { error: 'Contain at least one letter.' })
    .regex(/[0-9]/, { error: 'Contain at least one number.' })
    .regex(/[^a-zA-Z0-9]/, {
      error: 'Contain at least one special character.',
    })
    .trim(),
})</code></pre>
<p>인증 공급자의 API 또는 데이터베이스에 불필요한 통화를 방지하려면, 정의 된 스키마와 일치하지 않는 경우 서버 행동에서 <code>return</code> 초기를 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions/auth.ts"'><code>import { SignupFormSchema, FormState } from '@/app/lib/definitions'

export async function signup(state: FormState, formData: FormData) {
  // Validate form fields
  const validatedFields = SignupFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
  })

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  // Call the provider or db to create a user...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions/auth.js"'><code>import { SignupFormSchema } from '@/app/lib/definitions'

export async function signup(state, formData) {
  // Validate form fields
  const validatedFields = SignupFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
  })

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  // Call the provider or db to create a user...
}</code></pre>
<p><code>&lt;SignupForm /&gt;</code>에서 React의 <code>useActionState</code> Hook을 사용하여 유효성 검사 오류를 표시할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={7,15,21,27-36} title="app/ui/signup-form.tsx"'><code>'use client'

import { signup } from '@/app/actions/auth'
import { useActionState } from 'react'

export default function SignupForm() {
  const [state, action, pending] = useActionState(signup, undefined)

  return (
    &lt;form action={action}&gt;
      &lt;div&gt;
        &lt;label htmlFor="name"&gt;Name&lt;/label&gt;
        &lt;input id="name" name="name" placeholder="Name" /&gt;
      &lt;/div&gt;
      {state?.errors?.name &amp;&amp; &lt;p&gt;{state.errors.name}&lt;/p&gt;}

      &lt;div&gt;
        &lt;label htmlFor="email"&gt;Email&lt;/label&gt;
        &lt;input id="email" name="email" placeholder="Email" /&gt;
      &lt;/div&gt;
      {state?.errors?.email &amp;&amp; &lt;p&gt;{state.errors.email}&lt;/p&gt;}

      &lt;div&gt;
        &lt;label htmlFor="password"&gt;Password&lt;/label&gt;
        &lt;input id="password" name="password" type="password" /&gt;
      &lt;/div&gt;
      {state?.errors?.password &amp;&amp; (
        &lt;div&gt;
          &lt;p&gt;Password must:&lt;/p&gt;
          &lt;ul&gt;
            {state.errors.password.map((error) =&gt; (
              &lt;li key={error}&gt;- {error}&lt;/li&gt;
            ))}
          &lt;/ul&gt;
        &lt;/div&gt;
      )}
      &lt;button disabled={pending} type="submit"&gt;
        Sign Up
      &lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={7,15,21,27-36} title="app/ui/signup-form.js"'><code>'use client'

import { signup } from '@/app/actions/auth'
import { useActionState } from 'react'

export default function SignupForm() {
  const [state, action, pending] = useActionState(signup, undefined)

  return (
    &lt;form action={action}&gt;
      &lt;div&gt;
        &lt;label htmlFor="name"&gt;Name&lt;/label&gt;
        &lt;input id="name" name="name" placeholder="Name" /&gt;
      &lt;/div&gt;
      {state?.errors?.name &amp;&amp; &lt;p&gt;{state.errors.name}&lt;/p&gt;}

      &lt;div&gt;
        &lt;label htmlFor="email"&gt;Email&lt;/label&gt;
        &lt;input id="email" name="email" placeholder="Email" /&gt;
      &lt;/div&gt;
      {state?.errors?.email &amp;&amp; &lt;p&gt;{state.errors.email}&lt;/p&gt;}

      &lt;div&gt;
        &lt;label htmlFor="password"&gt;Password&lt;/label&gt;
        &lt;input id="password" name="password" type="password" /&gt;
      &lt;/div&gt;
      {state?.errors?.password &amp;&amp; (
        &lt;div&gt;
          &lt;p&gt;Password must:&lt;/p&gt;
          &lt;ul&gt;
            {state.errors.password.map((error) =&gt; (
              &lt;li key={error}&gt;- {error}&lt;/li&gt;
            ))}
          &lt;/ul&gt;
        &lt;/div&gt;
      )}
      &lt;button disabled={pending} type="submit"&gt;
        Sign Up
      &lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>React 19, <code>useFormStatus</code>에서는 데이터, 방법, 행동과 같은 반환된 객체에 추가 키가 포함되어 있습니다. React 19,를 사용하지 않는 경우 <code>pending</code> 키만 사용할 수 있습니다.</li>
<li>데이터의 mutating 전에 항상 사용자가 작업을 수행 할 수 있도록 허가해야 합니다. 인증 및 권한 참조. <a href="#/docs/app/guides/authentication#authorization">↗ Authentication and Authorization</a></li>
</ul>
</blockquote>
<h4 id="3-create-a-user-or-check-user-credentials">3. 사용자를 만들거나 사용자 자격 증명을 확인</h4>
<p>인증 양식 필드를 유효화한 후, 인증 공급자의 API 또는 데이터베이스를 호출하여 사용자가 존재한 경우 새로운 사용자 계정 또는 확인을 만들 수 있습니다.</p>
<p>이전 예에서 계속</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions/auth.tsx"'><code>export async function signup(state: FormState, formData: FormData) {
  // 1. Validate form fields
  // ...

  // 2. Prepare data for insertion into database
  const { name, email, password } = validatedFields.data
  // e.g. Hash the user's password before storing it
  const hashedPassword = await bcrypt.hash(password, 10)

  // 3. Insert the user into the database or call an Auth Library's API
  const data = await db
    .insert(users)
    .values({
      name,
      email,
      password: hashedPassword,
    })
    .returning({ id: users.id })

  const user = data[0]

  if (!user) {
    return {
      message: 'An error occurred while creating your account.',
    }
  }

  // TODO:
  // 4. Create user session
  // 5. Redirect user
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/actions/auth.js"'><code>export async function signup(state, formData) {
  // 1. Validate form fields
  // ...

  // 2. Prepare data for insertion into database
  const { name, email, password } = validatedFields.data
  // e.g. Hash the user's password before storing it
  const hashedPassword = await bcrypt.hash(password, 10)

  // 3. Insert the user into the database or call an Library API
  const data = await db
    .insert(users)
    .values({
      name,
      email,
      password: hashedPassword,
    })
    .returning({ id: users.id })

  const user = data[0]

  if (!user) {
    return {
      message: 'An error occurred while creating your account.',
    }
  }

  // TODO:
  // 4. Create user session
  // 5. Redirect user
}</code></pre>
<p>사용자 계정을 만들거나 사용자 자격 증명을 확인한 후, 사용자의 오스틴 상태를 관리하기 위해 세션을 만들 수 있습니다. <a href="#/docs/app/guides/authentication#session-management">세션 관리</a> 전략에 따라 세션은 쿠키나 데이터베이스에 저장될 수 있습니다. 세션 관리 섹션을 계속하여 더 많은 것을 배우십시오.</p>
<blockquote>
<p><strong>Tips:</strong></p>
<ul>
<li>위의 예는 교육의 목적에 대한 인증 단계를 중단했기 때문에 동사입니다. 자체 보안 솔루션을 구현하는 이 하이라이트는 빠르게 복잡해질 수 있습니다. <a href="#/docs/app/guides/authentication#auth-libraries">Auth Library</a>를 사용하여 프로세스를 단순화합니다.</li>
<li>사용자 경험을 향상시키기 위해 등록 흐름에서 중복 이메일 또는 사용자 이름에 대해 확인 할 수 있습니다. 예를 들어, 사용자 유형으로 사용자 이름 또는 입력 필드는 초점이 잃습니다. 이 문서는 불필요한 양식 제출을 방지하고 사용자에게 즉각적인 피드백을 제공 할 수 있습니다. 이 체크의 빈도를 관리하기 위해 <a href="https://www.npmjs.com/package/use-debounce">use-debounce</a>와 같은 라이브러리와 요청을 debounce 할 수 있습니다.</li>
</ul>
</blockquote>
<h2 id="session-management">세션 관리</h2>
<p>세션 관리는 사용자의 인증 상태가 요청을 통해 보존된다는 것을 보장합니다. 세션이나 토큰을 생성, 저장, 상쾌하고 삭제하는 것이 포함됩니다.</p>
<p>두 가지 유형의 세션이 있습니다.</p>
<ol>
<li><a href="#/docs/app/guides/authentication#stateless-sessions">Stateless</a>: Session data (또는 토큰)는 브라우저의 쿠키에 저장됩니다. 쿠키는 각 요청으로 전송되며, 세션을 서버에서 확인 할 수 있습니다. 이 방법은 간단합니다. 그러나 제대로 구현되지 않는 경우 덜 안전 할 수 있습니다.</li>
<li>데이터베이스: 세션 데이터는 데이터베이스에 저장되며, 사용자의 브라우저는 암호화된 세션 ID를 수신하는 것입니다. 이 방법은 더 안전하지만 복잡한 서버 리소스를 사용할 수 있습니다. <a href="#/docs/app/guides/authentication#database-sessions">↗ Database</a></li>
</ol>
<blockquote>
<p>알아 두기</p>
<p>방법, 또는 둘 다 사용할 수 있지만, Iron-session 또는 <a href="https://github.com/panva/jose">Jose</a>와 같은 세션 관리 라이브러리를 사용하는 것이 좋습니다. <a href="https://github.com/vvo/iron-session">↗ iron-session</a></p>
</blockquote>
<h3 id="stateless-sessions">Stateless Sessions</h3>
<p>stateless 세션을 만들고 관리하려면 다음을 수행해야 할 몇 가지 단계가 있습니다.</p>
<ol>
<li>세션에 서명하는 데 사용되는 비밀 키 생성, 환경 변수로 저장. <a href="#/docs/app/guides/environment-variables">↗ environment variable</a></li>
<li>세션 관리 라이브러리를 사용하여 logic을 암호화/암호화 세션 데이터를 작성합니다.</li>
<li>Next.js <a href="#/docs/app/api-reference/functions/cookies">cookies</a> API를 사용하여 <code>cookies</code> 관리.</li>
</ol>
<p>위에서는, 사용자가 애플리케이션에 반환할 때, 세션을 업데이트할 수 있는 기능을 추가하는 것을 고려하고, 사용자가 로그아웃할 때 세션을 삭제합니다. <a href="#/docs/app/guides/authentication#updating-or-refreshing-sessions">↗ update (or refresh)</a> <a href="#/docs/app/guides/authentication#deleting-the-session">↗ delete</a></p>
<blockquote>
<p>알아 두기</p>
<p>auth 라이브러리가 세션 관리가 포함된 경우 확인. <a href="#/docs/app/guides/authentication#auth-libraries">↗ auth library</a></p>
</blockquote>
<h4 id="1-generating-a-secret-key">1. 비밀 키 생성</h4>
<p>세션에 서명할 수 있는 비밀 키를 생성할 수 있는 몇 가지 방법이 있습니다. 예를 들어, 터미널에서 <code>openssl</code> 명령을 사용할 수 있습니다.</p>
<pre data-lang='bash title="terminal"'><code>openssl rand -base64 32</code></pre>
<p>이 명령은 환경 변수 파일에 있는 비밀 키와 저장으로 사용할 수 있는 32-character 임의 문자열을 생성합니다. <a href="#/docs/app/guides/environment-variables">↗ environment variables file</a></p>
<pre data-lang='bash title=".env"'><code>SESSION_SECRET=your_secret_key</code></pre>
<p>세션 관리 논리에서 이 키를 참조 할 수 있습니다.</p>
<pre data-lang='js title="app/lib/session.js"'><code>const secretKey = process.env.SESSION_SECRET</code></pre>
<h4 id="2-encrypting-and-decrypting-sessions">2. 암호화 및 해독 세션</h4>
<p>다음, 당신은 암호를 암호화하고 해독 세션을 해독하기 위해 선호하는 세션 관리 라이브러리를 사용할 수 있습니다. 이전 예에서 계속하면, 우리는 <a href="https://www.npmjs.com/package/jose">Jose</a>와 React의 <a href="https://www.npmjs.com/package/server-only">server-only</a> 패키지를 사용하여 세션 관리 논리가 서버에서만 실행되도록합니다. <a href="#/docs/app/guides/authentication#session-management-libraries">↗ session management library</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/session.ts"'><code>import 'server-only'
import { SignJWT, jwtVerify } from 'jose'
import { SessionPayload } from '@/app/lib/definitions'

const secretKey = process.env.SESSION_SECRET
const encodedKey = new TextEncoder().encode(secretKey)

export async function encrypt(payload: SessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(encodedKey)
}

export async function decrypt(session: string | undefined = '') {
  try {
    const { payload } = await jwtVerify(session, encodedKey, {
      algorithms: ['HS256'],
    })
    return payload
  } catch (error) {
    console.log('Failed to verify session')
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/lib/session.js"'><code>import 'server-only'
import { SignJWT, jwtVerify } from 'jose'

const secretKey = process.env.SESSION_SECRET
const encodedKey = new TextEncoder().encode(secretKey)

export async function encrypt(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(encodedKey)
}

export async function decrypt(session) {
  try {
    const { payload } = await jwtVerify(session, encodedKey, {
      algorithms: ['HS256'],
    })
    return payload
  } catch (error) {
    console.log('Failed to verify session')
  }
}</code></pre>
<blockquote>
<p><strong>Tips:</strong></p>
<ul>
<li>페이로드는 사용자의 ID, 역할 등과 같은 후속 요청에 사용될 수있는 최소, 고유 한 사용자 데이터를 포함해야 합니다. 개인정보는 전화 번호, 이메일 주소, 신용카드 정보, 기타, 비밀번호와 같은 민감한 데이터를 포함하지 않아야 합니다.</li>
</ul>
</blockquote>
<h4 id="3-setting-cookies-recommended-options">3. 쿠키 설정 (추천 옵션)</h4>
<p>쿠키에 세션을 저장하려면 Next.js <a href="#/docs/app/api-reference/functions/cookies">cookies</a> API를 사용하십시오. 쿠키는 서버에서 설정되어야하며 권장된 옵션을 포함합니다.</p>
<ul>
<li>HttpOnly: 쿠키에 접근하여 클라이언트 측 JavaScript를 방지합니다.</li>
<li>Secure: 쿠키를 보내려면 https를 사용하십시오.</li>
<li>SameSite: 쿠키가 교차 사이트 요청으로 전송될 수 있는지 지정합니다.</li>
<li>Max-Age 또는 Expires : 특정 기간 후에 쿠키를 삭제합니다.</li>
<li>Path: 쿠키의 URL 경로 정의.</li>
</ul>
<p>이 옵션의 각에 대한 자세한 내용은 <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies">MDN</a>을 참조하시기 바랍니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/session.ts"'><code>import 'server-only'
import { cookies } from 'next/headers'

export async function createSession(userId: string) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  const session = await encrypt({ userId, expiresAt })
  const cookieStore = await cookies()

  cookieStore.set('session', session, {
    httpOnly: true,
    secure: true,
    expires: expiresAt,
    sameSite: 'lax',
    path: '/',
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/session.js"'><code>import 'server-only'
import { cookies } from 'next/headers'

export async function createSession(userId) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  const session = await encrypt({ userId, expiresAt })
  const cookieStore = await cookies()

  cookieStore.set('session', session, {
    httpOnly: true,
    secure: true,
    expires: expiresAt,
    sameSite: 'lax',
    path: '/',
  })
}</code></pre>
<p>서버 동작에서 <code>createSession()</code> 함수를 호출하고, <a href="#/docs/app/guides/redirecting">redirect()</a> API를 사용하여 사용자가 적절한 페이지로 리디렉션할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions/auth.ts"'><code>import { createSession } from '@/app/lib/session'

export async function signup(state: FormState, formData: FormData) {
  // Previous steps:
  // 1. Validate form fields
  // 2. Prepare data for insertion into database
  // 3. Insert the user into the database or call an Library API

  // Current steps:
  // 4. Create user session
  await createSession(user.id)
  // 5. Redirect user
  redirect('/profile')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions/auth.js"'><code>import { createSession } from '@/app/lib/session'

export async function signup(state, formData) {
  // Previous steps:
  // 1. Validate form fields
  // 2. Prepare data for insertion into database
  // 3. Insert the user into the database or call an Library API

  // Current steps:
  // 4. Create user session
  await createSession(user.id)
  // 5. Redirect user
  redirect('/profile')
}</code></pre>
<blockquote>
<p><strong>Tips:</strong></p>
<ul>
<li>쿠키는 클라이언트 측 타당성을 방지하기 위해 서버에서 설정되어야 합니다.</li>
<li>😀 시계: Next.js → YouTube (11 분)로 stateless 세션 및 인증에 대해 자세히 알아보세요. <a href="https://www.youtube.com/watch?v=DJvM2lSPn6w">↗ YouTube (11 minutes)</a></li>
</ul>
</blockquote>
<h4 id="updating-or-refreshing-sessions">Updating (또는 상쾌) 세션</h4>
<p>세션의 만료 시간을 연장할 수 있습니다. 이 기능은 사용자가 다시 애플리케이션에 액세스 한 후 로그인하는 데 유용합니다. 예를 들어:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/session.ts"'><code>import 'server-only'
import { cookies } from 'next/headers'
import { decrypt } from '@/app/lib/session'

export async function updateSession() {
  const session = (await cookies()).get('session')?.value
  const payload = await decrypt(session)

  if (!session || !payload) {
    return null
  }

  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

  const cookieStore = await cookies()
  cookieStore.set('session', session, {
    httpOnly: true,
    secure: true,
    expires: expires,
    sameSite: 'lax',
    path: '/',
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/session.js"'><code>import 'server-only'
import { cookies } from 'next/headers'
import { decrypt } from '@/app/lib/session'

export async function updateSession() {
  const cookieStore = await cookies()
  const session = cookieStore.get('session')?.value
  const payload = await decrypt(session)

  if (!session || !payload) {
    return null
  }

  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  cookieStore.set('session', session, {
    httpOnly: true,
    secure: true,
    expires: expires,
    sameSite: 'lax',
    path: '/',
  })
}</code></pre>
<blockquote>
<p><strong>Tip:</strong></p>
<p>auth 라이브러리가 새로 고침 토큰을 지원하면 사용자 세션을 확장 할 수 있습니다.</p>
</blockquote>
<h4 id="deleting-the-session">세션 삭제</h4>
<p>세션을 삭제하려면, 쿠키를 삭제할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/session.ts"'><code>import 'server-only'
import { cookies } from 'next/headers'

export async function deleteSession() {
  const cookieStore = await cookies()
  cookieStore.delete('session')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/session.js"'><code>import 'server-only'
import { cookies } from 'next/headers'

export async function deleteSession() {
  const cookieStore = await cookies()
  cookieStore.delete('session')
}</code></pre>
<p>그런 다음 로그아웃에서 예를 들어, 애플리케이션에서 <code>deleteSession()</code> 함수를 재사용 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions/auth.ts"'><code>import { cookies } from 'next/headers'
import { deleteSession } from '@/app/lib/session'

export async function logout() {
  await deleteSession()
  redirect('/login')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions/auth.js"'><code>import { cookies } from 'next/headers'
import { deleteSession } from '@/app/lib/session'

export async function logout() {
  await deleteSession()
  redirect('/login')
}</code></pre>
<h3 id="database-sessions">Database Sessions</h3>
<p>데이터베이스 세션을 만들고 관리하려면 다음 단계를 따르셔야합니다.</p>
<ol>
<li>데이터베이스에서 세션 및 데이터를 저장하기 위해 테이블을 작성하십시오 (또는 Auth Library가 이것을 처리하는 경우 확인).</li>
<li>삽입, 업데이트 및 삭제 세션에 기능 구현</li>
<li>사용자의 브라우저에서 저장하기 전에 세션 ID를 암호화하고 동기화에 데이터베이스 및 쿠키 유지를 보장합니다 (이 옵션이지만 <a href="#/docs/app/guides/authentication#optimistic-checks-with-proxy-optional">프록시</a>에서 낙관적 오순 검사를 권장).</li>
</ol>
<p>예를 들어</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/session.ts"'><code>import { cookies } from 'next/headers'
import { db } from '@/app/lib/db'
import { encrypt } from '@/app/lib/session'

export async function createSession(id: number) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

  // 1. Create a session in the database
  const data = await db
    .insert(sessions)
    .values({
      userId: id,
      expiresAt,
    })
    // Return the session ID
    .returning({ id: sessions.id })

  const sessionId = data[0].id

  // 2. Encrypt the session ID
  const session = await encrypt({ sessionId, expiresAt })

  // 3. Store the session in cookies for optimistic auth checks
  const cookieStore = await cookies()
  cookieStore.set('session', session, {
    httpOnly: true,
    secure: true,
    expires: expiresAt,
    sameSite: 'lax',
    path: '/',
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/session.js"'><code>import { cookies } from 'next/headers'
import { db } from '@/app/lib/db'
import { encrypt } from '@/app/lib/session'

export async function createSession(id) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

  // 1. Create a session in the database
  const data = await db
    .insert(sessions)
    .values({
      userId: id,
      expiresAt,
    })
    // Return the session ID
    .returning({ id: sessions.id })

  const sessionId = data[0].id

  // 2. Encrypt the session ID
  const session = await encrypt({ sessionId, expiresAt })

  // 3. Store the session in cookies for optimistic auth checks
  const cookieStore = await cookies()
  cookieStore.set('session', session, {
    httpOnly: true,
    secure: true,
    expires: expiresAt,
    sameSite: 'lax',
    path: '/',
  })
}</code></pre>
<blockquote>
<p><strong>Tips:</strong></p>
<ul>
<li>빠른 액세스의 경우 세션의 수명을 위해 서버 캐싱을 추가 고려할 수 있습니다. 또한 기본 데이터베이스에서 세션 데이터를 유지하고 쿼리의 수를 줄이기 위해 데이터 요청을 결합 할 수 있습니다.</li>
<li>데이터베이스 세션을 사용하도록 선택할 수 있습니다. 더 고급 사용 사례에 대한 데이터베이스 세션을 사용하려면 마지막 시간의 추적, 또는 활성 장치 수, 또는 사용자가 모든 장치에서 로그 할 수 있는 능력을 제공.</li>
</ul>
</blockquote>
<p>세션 관리 구현 후, 사용자가 애플리케이션에 액세스하고 수행 할 수 있는 방법을 제어하기 위해 권한 논리를 추가해야 합니다. 더 많은 것을 배우기 위해 권한 섹션으로 계속하십시오. <a href="#/docs/app/guides/authentication#authorization">↗ Authorization</a></p>
<h2 id="authorization">Authorization</h2>
<p>사용자가 인증되고 세션이 생성되면 사용자가 액세스 할 수 있는 기능을 제어 할 수 있습니다.</p>
<p>인증 확인의 두 가지 주요 유형이 있습니다.</p>
<ol>
<li>Optimistic: 사용자가 경로에 접근하거나 쿠키에 저장된 세션 데이터를 사용하여 작업을 수행 할 수 있는지 확인하십시오. 이 체크는 빠른 작업에 유용합니다. 표시/숨겨진 UI 요소 또는 사용자가 권한을 기반으로하는 리디렉션.</li>
<li>Secure: 사용자가 경로에 액세스하거나 데이터베이스에 저장된 세션 데이터를 사용하여 작업을 수행 할 수 있는지 확인하십시오. 이 체크는 더 안전하며 민감한 데이터 또는 행동에 대한 액세스를 요구하는 작업에 사용됩니다.</li>
</ol>
<p>두 경우, 우리는 추천합니다:</p>
<ul>
<li><a href="#/docs/app/guides/authentication#creating-a-data-access-layer-dal">Data Access Layer</a>를 작성하여 인증 논리를 집중</li>
<li>Data Transfer Objects(DTO)를 사용하여 필요한 데이터를 반환합니다. <a href="#/docs/app/guides/authentication#using-data-transfer-objects-dto">↗ Data Transfer Objects (DTO)</a></li>
<li>선택적으로 <a href="#/docs/app/guides/authentication#optimistic-checks-with-proxy-optional">Proxy</a>를 사용하여 낙관적인 체크를 수행합니다.</li>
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
<p>프록시는 초기 검사에 유용 할 수 있지만 데이터 보호에 방어의 유일한 라인이 될 수 없습니다. 보안 검사의 대다수는 데이터 소스에 가능한 한 닫히기로 수행되어야하며 데이터 액세스 레이어를 더 많은 정보를 참조하십시오. <a href="#/docs/app/guides/authentication#creating-a-data-access-layer-dal">↗ Data Access Layer</a></p>
<blockquote>
<p><strong>Tips:</strong></p>
<ul>
<li>프록시에서 <code>req.cookies.get('session')?.value</code>을 사용하여 쿠키를 읽을 수 있습니다.</li>
<li>프록시는 Node.js runtime을 사용하며 Auth 라이브러리 및 세션 관리 라이브러리가 호환되는지 확인하십시오.</li>
<li>프록시의 <code>matcher</code> 속성을 사용하여 프록시가 실행되어야하는 경로를 지정할 수 있습니다. 그러나, auth, 그것은 모든 루트에서 권장 프록시 실행입니다.</li>
</ul>
</blockquote>
<h3 id="creating-a-data-access-layer-dal">Data Access Layer(DAL) 만들기</h3>
<p>DAL을 작성하여 데이터 요청 및 권한 논리를 집중시키는 것이 좋습니다.</p>
<p>DAL은 사용자의 세션을 정의하는 기능을 포함해야하며 애플리케이션과 상호 작용합니다. 매우 적어도, 함수는 세션이 유효하다면, 리디렉션 또는 더 많은 요청을 만들기 위해 필요한 사용자 정보를 반환해야 합니다.</p>
<p>예를 들어, <code>verifySession()</code> 함수를 포함하는 DAL에 대한 별도의 파일을 만듭니다. 그런 다음 React 렌더링 패스에서 함수의 반환 값을 memoize하는 React의 캐시 API를 사용합니다. <a href="https://react.dev/reference/react/cache">↗ cache</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/dal.ts"'><code>import 'server-only'

import { cache } from 'react'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { decrypt } from '@/app/lib/session'

export const verifySession = cache(async () =&gt; {
  const cookie = (await cookies()).get('session')?.value
  const session = await decrypt(cookie)

  if (!session?.userId) {
    redirect('/login')
  }

  return { isAuth: true, userId: session.userId }
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/dal.js"'><code>import 'server-only'

import { cache } from 'react'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { decrypt } from '@/app/lib/session'

export const verifySession = cache(async () =&gt; {
  const cookie = (await cookies()).get('session')?.value
  const session = await decrypt(cookie)

  if (!session.userId) {
    redirect('/login')
  }

  return { isAuth: true, userId: session.userId }
})</code></pre>
<p>데이터 요청, 서버 작업 및 경로 핸들러의 <code>verifySession()</code> 함수를 호출 할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>React의 <a href="https://react.dev/reference/react/cache">cache</a>는 React 렌더링 패스 내에서 deduplicates입니다. Server Actions와 Route Handlers는 렌더링 패스의 일부가 아니라 래퍼는 아무것도하지 않으며 모든 호출은 함수를 실행합니다.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/dal.ts"'><code>export const getUser = cache(async () =&gt; {
  const session = await verifySession()
  if (!session) return null

  try {
    const data = await db.query.users.findMany({
      where: eq(users.id, session.userId),
      // Explicitly return the columns you need rather than the whole user object
      columns: {
        id: true,
        name: true,
        email: true,
      },
    })

    const user = data[0]

    return user
  } catch (error) {
    console.log('Failed to fetch user')
    return null
  }
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/lib/dal.js"'><code>export const getUser = cache(async () =&gt; {
  const session = await verifySession()
  if (!session) return null

  try {
    const data = await db.query.users.findMany({
      where: eq(users.id, session.userId),
      // Explicitly return the columns you need rather than the whole user object
      columns: {
        id: true,
        name: true,
        email: true,
      },
    })

    const user = data[0]

    return user
  } catch (error) {
    console.log('Failed to fetch user')
    return null
  }
})</code></pre>
<blockquote>
<p><strong>Tip:</strong></p>
<ul>
<li>DAL은 요청 시간에 데이터를 태칭하는 데 사용할 수 있습니다. 그러나 사용자간에 데이터를 공유하는 정적 경로의 경우 데이터는 시간과 요청에 따라 시간을 짓는 데 실패합니다. 정적 경로를 보호하는 <a href="#/docs/app/guides/authentication#optimistic-checks-with-proxy-optional">프록시</a>를 사용합니다.</li>
<li>보안 검사를 위해 세션이 데이터베이스와 세션 ID를 비교하여 유효하게 확인 할 수 있습니다. React의 캐시 기능을 사용하여 렌더링 패스 중에 데이터베이스에 불필요한 중복 요청을 방지합니다. <a href="https://react.dev/reference/react/cache">↗ cache</a></li>
<li><code>verifySession()</code>을 실행하는 JavaScript 클래스의 관련 데이터 요청을 통합 할 수 있습니다.</li>
</ul>
</blockquote>
<h3 id="using-data-transfer-objects-dto">Data Transfer Objects (DTO)를 사용하여</h3>
<p>데이터 검색 시, 애플리케이션에서 사용 될 필요한 데이터만 반환하는 것이 좋습니다. 전체 객체가 아닙니다. 예를 들어, 사용자 데이터를 fetching하는 경우, 비밀번호, 전화 번호 등을 포함할 수 있는 전체 사용자 객체보다 사용자 ID와 이름을 반환할 수 있습니다.</p>
<p>그러나, 반환된 데이터 구조에 대한 제어가 없거나 클라이언트에게 전달되는 전체 개체를 피하려는 팀에서 일하는 경우, 당신은 어떤 필드가 클라이언트에 노출 될 수있는 안전한 지정된 것과 같은 전략을 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/dto.ts"'><code>import 'server-only'
import { getUser } from '@/app/lib/dal'

function canSeeUsername(viewer: User) {
  return true
}

function canSeePhoneNumber(viewer: User, team: string) {
  return viewer.isAdmin || team === viewer.team
}

export async function getProfileDTO(slug: string) {
  const data = await db.query.users.findMany({
    where: eq(users.slug, slug),
    // Return specific columns here
  })
  const user = data[0]

  const currentUser = await getUser(user.id)

  // Or return only what's specific to the query here
  return {
    username: canSeeUsername(currentUser) ? user.username : null,
    phonenumber: canSeePhoneNumber(currentUser, user.team)
      ? user.phonenumber
      : null,
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/dto.js"'><code>import 'server-only'
import { getUser } from '@/app/lib/dal'

function canSeeUsername(viewer) {
  return true
}

function canSeePhoneNumber(viewer, team) {
  return viewer.isAdmin || team === viewer.team
}

export async function getProfileDTO(slug) {
  const data = await db.query.users.findMany({
    where: eq(users.slug, slug),
    // Return specific columns here
  })
  const user = data[0]

  const currentUser = await getUser(user.id)

  // Or return only what's specific to the query here
  return {
    username: canSeeUsername(currentUser) ? user.username : null,
    phonenumber: canSeePhoneNumber(currentUser, user.team)
      ? user.phonenumber
      : null,
  }
}</code></pre>
<p>DAL 및 DTO를 사용하여 데이터 요청 및 승인 논리를 집중함으로써 모든 데이터 요청이 안전하고 일관성이 유지되도록하며, 감사 및 디버그를 애플리케이션 규모로 쉽게 관리 할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>toJSON()</code>을 사용하여 DTO를 정의 할 수 있는 다른 방법의 몇 가지가 있으며 위의 예와 같은 개별 기능 또는 JS 클래스. 이 JavaScript 패턴은 React나 Next.js 기능이 아니라, 애플리케이션의 최고의 패턴을 찾는 데 몇 가지 연구를 하는 것이 좋습니다.</li>
<li>다음의 보안 모범 사례에 대해 자세히 알아보세요.js 기사. <a href="https://nextjs.org/blog/security-nextjs-server-components-actions">↗ Security in Next.js article</a></li>
</ul>
</blockquote>
<h3 id="server-components">서버 컴포넌트</h3>
<p><a href="#/docs/app/getting-started/server-and-client-components">서버 컴포넌트</a>의 Auth 체크는 역할 기반 액세스를 위해 유용합니다. 예를 들어, 사용자의 역할에 따라 컴포넌트를 조건으로 렌더링합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { verifySession } from '@/app/lib/dal'

export default async function Dashboard() {
  const session = await verifySession()
  const userRole = session?.role // Assuming 'role' is part of the session object

  if (userRole === 'admin') {
    return &lt;AdminDashboard /&gt;
  } else if (userRole === 'user') {
    return &lt;UserDashboard /&gt;
  } else {
    redirect('/login')
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.jsx"'><code>import { verifySession } from '@/app/lib/dal'

export default async function Dashboard() {
  const session = await verifySession()
  const userRole = session?.role // Assuming 'role' is part of the session object

  if (userRole === 'admin') {
    return &lt;AdminDashboard /&gt;
  } else if (userRole === 'user') {
    return &lt;UserDashboard /&gt;
  } else {
    redirect('/login')
  }
}</code></pre>
<p>예를 들어, DAL에서 <code>verifySession()</code> 함수를 사용하여 'admin', 'user', and unauthorized roles를 확인합니다. 이 패턴은 각 사용자가 자신의 역할에 적합한 컴포넌트와 상호 작용한다는 것을 보장합니다.</p>
<h3 id="layouts-and-auth-checks">레이아웃과 오순 체크</h3>
<p><a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">Partial Rendering</a>에 따라, 이 탐색에 재 렌더링하지 않고, 사용자 세션이 각 경로 변경에 체크되지 않을 것이라는 점을 의미 <a href="#/docs/app/api-reference/file-conventions/layout">레이아웃</a>에서 체크 할 때 신중하게해야 합니다.</p>
<p>또한, 경로 렌더링의 나머지를 제어하지 않습니다. 루트 세그먼트와 평행한 경로 슬롯은 라우터에 의해 렌더링되므로, 숨기는 레이아웃은 <a href="#/docs/app/glossary#rsc-payload">RSC Payload</a>에서 실행 또는 표시되지 않습니다. <a href="#/docs/app/api-reference/file-conventions/parallel-routes#conditional-routes">↗ parallel route slots</a></p>
<p>대신, 당신은 체크가 데이터 소스 또는 조건부 렌더링 될 컴포넌트에 닫아야한다.</p>
<p>예를 들어, 사용자 데이터를 fetches하고 nav의 사용자 이미지를 표시합니다. 레이아웃에서 auth 체크를 수행 대신, 레이아웃에서 사용자 데이터 (<code>getUser()</code>)를 꺼내 <a href="#/docs/app/guides/authentication#creating-a-data-access-layer-dal">DAL</a>에서 auth 체크를 수행해야 합니다.</p>
<p><code>getUser()</code>이 애플리케이션 내에서 호출되는 것을 보장하며, auth check는 수행되며 사용자가 데이터를 액세스 할 수 있도록 잊혀진 개발자를 방지합니다.</p>
<h4 id="auth-and-streaming">Auth 및 스트리밍</h4>
<p>세션 및 사용자 데이터는 종종 쉘 UI (헤더, nav)에서 나타납니다. <code>cookies()</code>, <code>headers()</code> 또는 DAL에 상단 레벨 <code>await</code>은 그 세그먼트에 대한 첫 번째 스트림 펑크를 지연하고 그 작업 뒤에 <code>{children}</code>를 보유합니다.</p>
<p>쉘의 일부만 세션 데이터 (예를 들어, 사용자 메뉴)를 필요로한다면, <code>await</code>을 배열된 서버 컴포넌트로 이동하고 <code>&lt;Suspense&gt;</code>에서 포장하여 페이지 스트림의 나머지 부분을 먼저 이동합니다. 패턴에 대한 동적 액세스를 푸시하십시오. <a href="#/docs/app/guides/streaming#push-dynamic-access-down">↗ 푸시 동적 액세스 다운</a></p>
<p>클라이언트 컴포넌트는 DAL을 가져올 수 없습니다. start validSession(), <code>getUser()</code>, 또는 부모 서버 컴포넌트와 유사하게, 그리고 클라이언트 자녀에게 데이터를 props 또는 context 공급자를 통해 전달합니다. 이 패턴을 위해 Context Provider 내에서 React의 사용을 확인하고 React의 <a href="https://react.dev/reference/react/experimental_taintUniqueValue">taintUniqueValue</a> API를 사용하여 클라이언트에 도달하여 민감한 세션 필드를 유지하십시오. <a href="#/docs/app/guides/single-page-applications#using-reacts-use-within-a-context-provider">↗ Context Provider 내에서 React의 사용 사용</a></p>
<h4 id="auth-checks-in-page-components">페이지 컴포넌트에서 Auth 체크</h4>
<p>예를 들어, 대시보드 페이지에서 사용자 세션을 확인하고 사용자 데이터를 태칭할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { verifySession } from '@/app/lib/dal'

export default async function DashboardPage() {
  const session = await verifySession()

  // Fetch user-specific data from your database or data source
  const user = await getUserData(session.userId)

  return (
    &lt;div&gt;
      &lt;h1&gt;Welcome, {user.name}&lt;/h1&gt;
      {/* Dashboard content */}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.jsx"'><code>import { verifySession } from '@/app/lib/dal'

export default async function DashboardPage() {
  const session = await verifySession()

  // Fetch user-specific data from your database or data source
  const user = await getUserData(session.userId)

  return (
    &lt;div&gt;
      &lt;h1&gt;Welcome, {user.name}&lt;/h1&gt;
      {/* Dashboard content */}
    &lt;/div&gt;
  )
}</code></pre>
<h4 id="auth-checks-in-leaf-components">잎 컴포넌트에 Auth 검사</h4>
<p>사용자의 권한을 기반으로 UI 요소를 조건으로 렌더링하는 잎 컴포넌트에서 auth 검사를 수행 할 수 있습니다. 예를 들어, 관리자 전용 작업을 표시하는 컴포넌트 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/admin-actions.tsx"'><code>import { verifySession } from '@/app/lib/dal'

export default async function AdminActions() {
  const session = await verifySession()
  const userRole = session?.role

  if (userRole !== 'admin') {
    return null
  }

  return (
    &lt;div&gt;
      &lt;button&gt;Delete User&lt;/button&gt;
      &lt;button&gt;Edit Settings&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/admin-actions.jsx"'><code>import { verifySession } from '@/app/lib/dal'

export default async function AdminActions() {
  const session = await verifySession()
  const userRole = session?.role

  if (userRole !== 'admin') {
    return null
  }

  return (
    &lt;div&gt;
      &lt;button&gt;Delete User&lt;/button&gt;
      &lt;button&gt;Edit Settings&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>이 패턴은 사용자 권한을 기반으로 UI 요소를 표시하거나 숨기며, auth 체크가 각 컴포넌트의 렌더링 시간에 발생합니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>SPA의 일반적인 패턴은 사용자가 승인되지 않은 경우 레이아웃 또는 최상위 컴포넌트의 <code>return null</code>입니다. 이 패턴은 다음부터 권장되지 않습니다.js 애플리케이션은 여러 항목 포인트를 가지고 있으며, 둥지 경로 세그먼트 및 서버 동작을 액세스하지 않습니다.</li>
<li>이 컴포넌트에서 호출 된 모든 서버 동작은 클라이언트 측 UI 제한으로 자체 승인 검사를 수행 할 수 없다는 것을 보장하는 것은 보안에 충분하지 않습니다.</li>
</ul>
</blockquote>
<h3 id="server-actions">Server Actions</h3>
<p>API 엔드포인트를 공개하는 것과 동일한 보안 고려사항을 가진 <a href="#/docs/app/guides/server-actions">Server Actions</a>를 처리하고, 사용자가 mutation을 수행 할 수 있는지 확인한다.</p>
<p>아래 예시에서, 우리는 사용자가 진행하는 작업을 허용하기 전에 역할 확인:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/actions.ts"'><code>'use server'
import { verifySession } from '@/app/lib/dal'

export async function serverAction(formData: FormData) {
  const session = await verifySession()
  const userRole = session?.role

  // Return early if user is not authorized to perform the action
  if (userRole !== 'admin') {
    return null
  }

  // Proceed with the action for authorized users
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/actions.js"'><code>'use server'
import { verifySession } from '@/app/lib/dal'

export async function serverAction() {
  const session = await verifySession()
  const userRole = session?.role

  // Return early if user is not authorized to perform the action
  if (userRole !== 'admin') {
    return null
  }

  // Proceed with the action for authorized users
}</code></pre>
<h3 id="route-handlers">라우트 핸들러</h3>
<p>API 엔드포인트를 공개하는 것과 동일한 보안 고려사항을 가진 <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>를 취급하고, 사용자가 Route Handler에 접근할 수 있는 경우 확인.</p>
<p>예를 들어</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>import { verifySession } from '@/app/lib/dal'

export async function GET() {
  // User authentication and role verification
  const session = await verifySession()

  // Check if the user is authenticated
  if (!session) {
    // User is not authenticated
    return new Response(null, { status: 401 })
  }

  // Check if the user has the 'admin' role
  if (session?.role !== 'admin') {
    // User is authenticated but does not have the right permissions
    return new Response(null, { status: 403 })
  }

  // Continue for authorized users
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>import { verifySession } from '@/app/lib/dal'

export async function GET() {
  // User authentication and role verification
  const session = await verifySession()

  // Check if the user is authenticated
  if (!session) {
    // User is not authenticated
    return new Response(null, { status: 401 })
  }

  // Check if the user has the 'admin' role
  if (session?.role !== 'admin') {
    // User is authenticated but does not have the right permissions
    return new Response(null, { status: 403 })
  }

  // Continue for authorized users
}</code></pre>
<p>위의 예는 두 계층 보안 검사로 Route Handler를 보여줍니다. 그것은 활성 세션에 대한 첫 번째 검사를하고, 로그인 사용자가 'admin'인지 확인합니다.</p>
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
<li><strong><a href="#/docs/app/guides/authentication#authentication">Authentication</a></strong>: Verifies if the user is who they say they are. It requires the user to prove their identity with something they have, such as a username and password.</li>
<li><strong><a href="#/docs/app/guides/authentication#session-management">Session Management</a></strong>: Tracks the user's auth state across requests.</li>
<li><strong><a href="#/docs/app/guides/authentication#authorization">Authorization</a></strong>: Decides what routes and data the user can access.</li>
</ol>
<p>This diagram shows the authentication flow using React and Next.js features:</p>
<p><img alt="Diagram showing the authentication flow with React and Next.js features" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/authentication-overview-new.png"/></p>
<p>The examples on this page walk through basic username and password auth for educational purposes. While you can implement a custom auth solution, for increased security and simplicity, we recommend using an authentication library. These offer built-in solutions for authentication, session management, and authorization, as well as additional features such as social logins, multi-factor authentication, and role-based access control. You can find a list in the <a href="#/docs/app/guides/authentication#auth-libraries">Auth Libraries</a> section.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>With <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> enabled, reading the session and caching per-user data follow specific rules. See <a href="#/docs/app/guides/authentication-with-cache-components">Authentication with Cache Components</a>.</p>
</blockquote>
<h2 id="authentication">Authentication</h2>
<h3 id="sign-up-and-login-functionality">Sign-up and login functionality</h3>
<p>You can use the <a href="https://react.dev/reference/react-dom/components/form"><code>&lt;form&gt;</code></a> element with React's <a href="#/docs/app/getting-started/mutating-data">Server Actions</a> and <code>useActionState</code> to capture user credentials, validate form fields, and call your Authentication Provider's API or database.</p>
<p>Since Server Actions always execute on the server, they provide a secure environment for handling authentication logic.</p>
<p>Here are the steps to implement signup/login functionality:</p>
<h4 id="1-capture-user-credentials">1. Capture user credentials</h4>
<p>To capture user credentials, create a form that invokes a Server Action on submission. For example, a signup form that accepts the user's name, email, and password:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/signup-form.tsx"'><code>import { signup } from '@/app/actions/auth'

export function SignupForm() {
  return (
    &lt;form action={signup}&gt;
      &lt;div&gt;
        &lt;label htmlFor="name"&gt;Name&lt;/label&gt;
        &lt;input id="name" name="name" placeholder="Name" /&gt;
      &lt;/div&gt;
      &lt;div&gt;
        &lt;label htmlFor="email"&gt;Email&lt;/label&gt;
        &lt;input id="email" name="email" type="email" placeholder="Email" /&gt;
      &lt;/div&gt;
      &lt;div&gt;
        &lt;label htmlFor="password"&gt;Password&lt;/label&gt;
        &lt;input id="password" name="password" type="password" /&gt;
      &lt;/div&gt;
      &lt;button type="submit"&gt;Sign Up&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<pre data-lang='tsx title="app/actions/auth.ts"'><code>export async function signup(formData: FormData) {}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/signup-form.js"'><code>import { signup } from '@/app/actions/auth'

export function SignupForm() {
  return (
    &lt;form action={signup}&gt;
      &lt;div&gt;
        &lt;label htmlFor="name"&gt;Name&lt;/label&gt;
        &lt;input id="name" name="name" placeholder="Name" /&gt;
      &lt;/div&gt;
      &lt;div&gt;
        &lt;label htmlFor="email"&gt;Email&lt;/label&gt;
        &lt;input id="email" name="email" type="email" placeholder="Email" /&gt;
      &lt;/div&gt;
      &lt;div&gt;
        &lt;label htmlFor="password"&gt;Password&lt;/label&gt;
        &lt;input id="password" name="password" type="password" /&gt;
      &lt;/div&gt;
      &lt;button type="submit"&gt;Sign Up&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<pre data-lang='jsx title="app/actions/auth.js"'><code>export async function signup(formData) {}</code></pre>
<h4 id="2-validate-form-fields-on-the-server">2. Validate form fields on the server</h4>
<p>Use the Server Action to validate the form fields on the server. If your authentication provider doesn't provide form validation, you can use a schema validation library like <a href="https://zod.dev/">Zod</a>, <a href="https://valibot.dev/">Valibot</a> or <a href="https://github.com/jquense/yup">Yup</a>.</p>
<p>Using Zod as an example, you can define a form schema with appropriate error messages:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/definitions.ts"'><code>import * as z from 'zod'

export const SignupFormSchema = z.object({
  name: z
    .string()
    .min(2, { error: 'Name must be at least 2 characters long.' })
    .trim(),
  email: z.email({ error: 'Please enter a valid email.' }).trim(),
  password: z
    .string()
    .min(8, { error: 'Be at least 8 characters long' })
    .regex(/[a-zA-Z]/, { error: 'Contain at least one letter.' })
    .regex(/[0-9]/, { error: 'Contain at least one number.' })
    .regex(/[^a-zA-Z0-9]/, {
      error: 'Contain at least one special character.',
    })
    .trim(),
})

export type FormState =
  | {
      errors?: {
        name?: string[]
        email?: string[]
        password?: string[]
      }
      message?: string
    }
  | undefined</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/definitions.js"'><code>import * as z from 'zod'

export const SignupFormSchema = z.object({
  name: z
    .string()
    .min(2, { error: 'Name must be at least 2 characters long.' })
    .trim(),
  email: z.email({ error: 'Please enter a valid email.' }).trim(),
  password: z
    .string()
    .min(8, { error: 'Be at least 8 characters long' })
    .regex(/[a-zA-Z]/, { error: 'Contain at least one letter.' })
    .regex(/[0-9]/, { error: 'Contain at least one number.' })
    .regex(/[^a-zA-Z0-9]/, {
      error: 'Contain at least one special character.',
    })
    .trim(),
})</code></pre>
<p>To prevent unnecessary calls to your authentication provider's API or database, you can <code>return</code> early in the Server Action if any form fields do not match the defined schema.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions/auth.ts"'><code>import { SignupFormSchema, FormState } from '@/app/lib/definitions'

export async function signup(state: FormState, formData: FormData) {
  // Validate form fields
  const validatedFields = SignupFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
  })

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  // Call the provider or db to create a user...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions/auth.js"'><code>import { SignupFormSchema } from '@/app/lib/definitions'

export async function signup(state, formData) {
  // Validate form fields
  const validatedFields = SignupFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
  })

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  // Call the provider or db to create a user...
}</code></pre>
<p>Back in your <code>&lt;SignupForm /&gt;</code>, you can use React's <code>useActionState</code> hook to display validation errors while the form is submitting:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={7,15,21,27-36} title="app/ui/signup-form.tsx"'><code>'use client'

import { signup } from '@/app/actions/auth'
import { useActionState } from 'react'

export default function SignupForm() {
  const [state, action, pending] = useActionState(signup, undefined)

  return (
    &lt;form action={action}&gt;
      &lt;div&gt;
        &lt;label htmlFor="name"&gt;Name&lt;/label&gt;
        &lt;input id="name" name="name" placeholder="Name" /&gt;
      &lt;/div&gt;
      {state?.errors?.name &amp;&amp; &lt;p&gt;{state.errors.name}&lt;/p&gt;}

      &lt;div&gt;
        &lt;label htmlFor="email"&gt;Email&lt;/label&gt;
        &lt;input id="email" name="email" placeholder="Email" /&gt;
      &lt;/div&gt;
      {state?.errors?.email &amp;&amp; &lt;p&gt;{state.errors.email}&lt;/p&gt;}

      &lt;div&gt;
        &lt;label htmlFor="password"&gt;Password&lt;/label&gt;
        &lt;input id="password" name="password" type="password" /&gt;
      &lt;/div&gt;
      {state?.errors?.password &amp;&amp; (
        &lt;div&gt;
          &lt;p&gt;Password must:&lt;/p&gt;
          &lt;ul&gt;
            {state.errors.password.map((error) =&gt; (
              &lt;li key={error}&gt;- {error}&lt;/li&gt;
            ))}
          &lt;/ul&gt;
        &lt;/div&gt;
      )}
      &lt;button disabled={pending} type="submit"&gt;
        Sign Up
      &lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={7,15,21,27-36} title="app/ui/signup-form.js"'><code>'use client'

import { signup } from '@/app/actions/auth'
import { useActionState } from 'react'

export default function SignupForm() {
  const [state, action, pending] = useActionState(signup, undefined)

  return (
    &lt;form action={action}&gt;
      &lt;div&gt;
        &lt;label htmlFor="name"&gt;Name&lt;/label&gt;
        &lt;input id="name" name="name" placeholder="Name" /&gt;
      &lt;/div&gt;
      {state?.errors?.name &amp;&amp; &lt;p&gt;{state.errors.name}&lt;/p&gt;}

      &lt;div&gt;
        &lt;label htmlFor="email"&gt;Email&lt;/label&gt;
        &lt;input id="email" name="email" placeholder="Email" /&gt;
      &lt;/div&gt;
      {state?.errors?.email &amp;&amp; &lt;p&gt;{state.errors.email}&lt;/p&gt;}

      &lt;div&gt;
        &lt;label htmlFor="password"&gt;Password&lt;/label&gt;
        &lt;input id="password" name="password" type="password" /&gt;
      &lt;/div&gt;
      {state?.errors?.password &amp;&amp; (
        &lt;div&gt;
          &lt;p&gt;Password must:&lt;/p&gt;
          &lt;ul&gt;
            {state.errors.password.map((error) =&gt; (
              &lt;li key={error}&gt;- {error}&lt;/li&gt;
            ))}
          &lt;/ul&gt;
        &lt;/div&gt;
      )}
      &lt;button disabled={pending} type="submit"&gt;
        Sign Up
      &lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>In React 19, <code>useFormStatus</code> includes additional keys on the returned object, like data, method, and action. If you are not using React 19, only the <code>pending</code> key is available.</li>
<li>Before mutating data, you should always ensure a user is also authorized to perform the action. See <a href="#/docs/app/guides/authentication#authorization">Authentication and Authorization</a>.</li>
</ul>
</blockquote>
<h4 id="3-create-a-user-or-check-user-credentials">3. Create a user or check user credentials</h4>
<p>After validating form fields, you can create a new user account or check if the user exists by calling your authentication provider's API or database.</p>
<p>Continuing from the previous example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions/auth.tsx"'><code>export async function signup(state: FormState, formData: FormData) {
  // 1. Validate form fields
  // ...

  // 2. Prepare data for insertion into database
  const { name, email, password } = validatedFields.data
  // e.g. Hash the user's password before storing it
  const hashedPassword = await bcrypt.hash(password, 10)

  // 3. Insert the user into the database or call an Auth Library's API
  const data = await db
    .insert(users)
    .values({
      name,
      email,
      password: hashedPassword,
    })
    .returning({ id: users.id })

  const user = data[0]

  if (!user) {
    return {
      message: 'An error occurred while creating your account.',
    }
  }

  // TODO:
  // 4. Create user session
  // 5. Redirect user
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/actions/auth.js"'><code>export async function signup(state, formData) {
  // 1. Validate form fields
  // ...

  // 2. Prepare data for insertion into database
  const { name, email, password } = validatedFields.data
  // e.g. Hash the user's password before storing it
  const hashedPassword = await bcrypt.hash(password, 10)

  // 3. Insert the user into the database or call an Library API
  const data = await db
    .insert(users)
    .values({
      name,
      email,
      password: hashedPassword,
    })
    .returning({ id: users.id })

  const user = data[0]

  if (!user) {
    return {
      message: 'An error occurred while creating your account.',
    }
  }

  // TODO:
  // 4. Create user session
  // 5. Redirect user
}</code></pre>
<p>After successfully creating the user account or verifying the user credentials, you can create a session to manage the user's auth state. Depending on your session management strategy, the session can be stored in a cookie or database, or both. Continue to the <a href="#/docs/app/guides/authentication#session-management">Session Management</a> section to learn more.</p>
<blockquote>
<p><strong>Tips:</strong></p>
<ul>
<li>The example above is verbose since it breaks down the authentication steps for the purpose of education. This highlights that implementing your own secure solution can quickly become complex. Consider using an <a href="#/docs/app/guides/authentication#auth-libraries">Auth Library</a> to simplify the process.</li>
<li>To improve the user experience, you may want to check for duplicate emails or usernames earlier in the registration flow. For example, as the user types in a username or the input field loses focus. This can help prevent unnecessary form submissions and provide immediate feedback to the user. You can debounce requests with libraries such as <a href="https://www.npmjs.com/package/use-debounce">use-debounce</a> to manage the frequency of these checks.</li>
</ul>
</blockquote>
<h2 id="session-management">Session Management</h2>
<p>Session management ensures that the user's authenticated state is preserved across requests. It involves creating, storing, refreshing, and deleting sessions or tokens.</p>
<p>There are two types of sessions:</p>
<ol>
<li><a href="#/docs/app/guides/authentication#stateless-sessions"><strong>Stateless</strong></a>: Session data (or a token) is stored in the browser's cookies. The cookie is sent with each request, allowing the session to be verified on the server. This method is simpler, but can be less secure if not implemented correctly.</li>
<li><a href="#/docs/app/guides/authentication#database-sessions"><strong>Database</strong></a>: Session data is stored in a database, with the user's browser only receiving the encrypted session ID. This method is more secure, but can be complex and use more server resources.</li>
</ol>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>While you can use either method, or both, we recommend using a session management library such as <a href="https://github.com/vvo/iron-session">iron-session</a> or <a href="https://github.com/panva/jose">Jose</a>.</p>
</blockquote>
<h3 id="stateless-sessions">Stateless Sessions</h3>
<p>To create and manage stateless sessions, there are a few steps you need to follow:</p>
<ol>
<li>Generate a secret key, which will be used to sign your session, and store it as an <a href="#/docs/app/guides/environment-variables">environment variable</a>.</li>
<li>Write logic to encrypt/decrypt session data using a session management library.</li>
<li>Manage cookies using the Next.js <a href="#/docs/app/api-reference/functions/cookies"><code>cookies</code></a> API.</li>
</ol>
<p>In addition to the above, consider adding functionality to <a href="#/docs/app/guides/authentication#updating-or-refreshing-sessions">update (or refresh)</a> the session when the user returns to the application, and <a href="#/docs/app/guides/authentication#deleting-the-session">delete</a> the session when the user logs out.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Check if your <a href="#/docs/app/guides/authentication#auth-libraries">auth library</a> includes session management.</p>
</blockquote>
<h4 id="1-generating-a-secret-key">1. Generating a secret key</h4>
<p>There are a few ways you can generate secret key to sign your session. For example, you may choose to use the <code>openssl</code> command in your terminal:</p>
<pre data-lang='bash title="terminal"'><code>openssl rand -base64 32</code></pre>
<p>This command generates a 32-character random string that you can use as your secret key and store in your <a href="#/docs/app/guides/environment-variables">environment variables file</a>:</p>
<pre data-lang='bash title=".env"'><code>SESSION_SECRET=your_secret_key</code></pre>
<p>You can then reference this key in your session management logic:</p>
<pre data-lang='js title="app/lib/session.js"'><code>const secretKey = process.env.SESSION_SECRET</code></pre>
<h4 id="2-encrypting-and-decrypting-sessions">2. Encrypting and decrypting sessions</h4>
<p>Next, you can use your preferred <a href="#/docs/app/guides/authentication#session-management-libraries">session management library</a> to encrypt and decrypt sessions. Continuing from the previous example, we'll use <a href="https://www.npmjs.com/package/jose">Jose</a> and React's <a href="https://www.npmjs.com/package/server-only"><code>server-only</code></a> package to ensure that your session management logic is only executed on the server.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/session.ts"'><code>import 'server-only'
import { SignJWT, jwtVerify } from 'jose'
import { SessionPayload } from '@/app/lib/definitions'

const secretKey = process.env.SESSION_SECRET
const encodedKey = new TextEncoder().encode(secretKey)

export async function encrypt(payload: SessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(encodedKey)
}

export async function decrypt(session: string | undefined = '') {
  try {
    const { payload } = await jwtVerify(session, encodedKey, {
      algorithms: ['HS256'],
    })
    return payload
  } catch (error) {
    console.log('Failed to verify session')
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/lib/session.js"'><code>import 'server-only'
import { SignJWT, jwtVerify } from 'jose'

const secretKey = process.env.SESSION_SECRET
const encodedKey = new TextEncoder().encode(secretKey)

export async function encrypt(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(encodedKey)
}

export async function decrypt(session) {
  try {
    const { payload } = await jwtVerify(session, encodedKey, {
      algorithms: ['HS256'],
    })
    return payload
  } catch (error) {
    console.log('Failed to verify session')
  }
}</code></pre>
<blockquote>
<p><strong>Tips:</strong></p>
<ul>
<li>The payload should contain the <strong>minimum</strong>, unique user data that'll be used in subsequent requests, such as the user's ID, role, etc. It should not contain personally identifiable information like phone number, email address, credit card information, etc, or sensitive data like passwords.</li>
</ul>
</blockquote>
<h4 id="3-setting-cookies-recommended-options">3. Setting cookies (recommended options)</h4>
<p>To store the session in a cookie, use the Next.js <a href="#/docs/app/api-reference/functions/cookies"><code>cookies</code></a> API. The cookie should be set on the server, and include the recommended options:</p>
<ul>
<li><strong>HttpOnly</strong>: Prevents client-side JavaScript from accessing the cookie.</li>
<li><strong>Secure</strong>: Use https to send the cookie.</li>
<li><strong>SameSite</strong>: Specify whether the cookie can be sent with cross-site requests.</li>
<li><strong>Max-Age or Expires</strong>: Delete the cookie after a certain period.</li>
<li><strong>Path</strong>: Define the URL path for the cookie.</li>
</ul>
<p>Please refer to <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies">MDN</a> for more information on each of these options.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/session.ts"'><code>import 'server-only'
import { cookies } from 'next/headers'

export async function createSession(userId: string) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  const session = await encrypt({ userId, expiresAt })
  const cookieStore = await cookies()

  cookieStore.set('session', session, {
    httpOnly: true,
    secure: true,
    expires: expiresAt,
    sameSite: 'lax',
    path: '/',
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/session.js"'><code>import 'server-only'
import { cookies } from 'next/headers'

export async function createSession(userId) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  const session = await encrypt({ userId, expiresAt })
  const cookieStore = await cookies()

  cookieStore.set('session', session, {
    httpOnly: true,
    secure: true,
    expires: expiresAt,
    sameSite: 'lax',
    path: '/',
  })
}</code></pre>
<p>Back in your Server Action, you can invoke the <code>createSession()</code> function, and use the <a href="#/docs/app/guides/redirecting"><code>redirect()</code></a> API to redirect the user to the appropriate page:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions/auth.ts"'><code>import { createSession } from '@/app/lib/session'

export async function signup(state: FormState, formData: FormData) {
  // Previous steps:
  // 1. Validate form fields
  // 2. Prepare data for insertion into database
  // 3. Insert the user into the database or call an Library API

  // Current steps:
  // 4. Create user session
  await createSession(user.id)
  // 5. Redirect user
  redirect('/profile')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions/auth.js"'><code>import { createSession } from '@/app/lib/session'

export async function signup(state, formData) {
  // Previous steps:
  // 1. Validate form fields
  // 2. Prepare data for insertion into database
  // 3. Insert the user into the database or call an Library API

  // Current steps:
  // 4. Create user session
  await createSession(user.id)
  // 5. Redirect user
  redirect('/profile')
}</code></pre>
<blockquote>
<p><strong>Tips:</strong></p>
<ul>
<li><strong>Cookies should be set on the server</strong> to prevent client-side tampering.</li>
<li>🎥 Watch: Learn more about stateless sessions and authentication with Next.js → <a href="https://www.youtube.com/watch?v=DJvM2lSPn6w">YouTube (11 minutes)</a>.</li>
</ul>
</blockquote>
<h4 id="updating-or-refreshing-sessions">Updating (or refreshing) sessions</h4>
<p>You can also extend the session's expiration time. This is useful for keeping the user logged in after they access the application again. For example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/session.ts"'><code>import 'server-only'
import { cookies } from 'next/headers'
import { decrypt } from '@/app/lib/session'

export async function updateSession() {
  const session = (await cookies()).get('session')?.value
  const payload = await decrypt(session)

  if (!session || !payload) {
    return null
  }

  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

  const cookieStore = await cookies()
  cookieStore.set('session', session, {
    httpOnly: true,
    secure: true,
    expires: expires,
    sameSite: 'lax',
    path: '/',
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/session.js"'><code>import 'server-only'
import { cookies } from 'next/headers'
import { decrypt } from '@/app/lib/session'

export async function updateSession() {
  const cookieStore = await cookies()
  const session = cookieStore.get('session')?.value
  const payload = await decrypt(session)

  if (!session || !payload) {
    return null
  }

  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  cookieStore.set('session', session, {
    httpOnly: true,
    secure: true,
    expires: expires,
    sameSite: 'lax',
    path: '/',
  })
}</code></pre>
<blockquote>
<p><strong>Tip:</strong></p>
<p>Check if your auth library supports refresh tokens, which can be used to extend the user's session.</p>
</blockquote>
<h4 id="deleting-the-session">Deleting the session</h4>
<p>To delete the session, you can delete the cookie:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/session.ts"'><code>import 'server-only'
import { cookies } from 'next/headers'

export async function deleteSession() {
  const cookieStore = await cookies()
  cookieStore.delete('session')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/session.js"'><code>import 'server-only'
import { cookies } from 'next/headers'

export async function deleteSession() {
  const cookieStore = await cookies()
  cookieStore.delete('session')
}</code></pre>
<p>Then you can reuse the <code>deleteSession()</code> function in your application, for example, on logout:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions/auth.ts"'><code>import { cookies } from 'next/headers'
import { deleteSession } from '@/app/lib/session'

export async function logout() {
  await deleteSession()
  redirect('/login')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions/auth.js"'><code>import { cookies } from 'next/headers'
import { deleteSession } from '@/app/lib/session'

export async function logout() {
  await deleteSession()
  redirect('/login')
}</code></pre>
<h3 id="database-sessions">Database Sessions</h3>
<p>To create and manage database sessions, you'll need to follow these steps:</p>
<ol>
<li>Create a table in your database to store session and data (or check if your Auth Library handles this).</li>
<li>Implement functionality to insert, update, and delete sessions</li>
<li>Encrypt the session ID before storing it in the user's browser, and ensure the database and cookie stay in sync (this is optional, but recommended for optimistic auth checks in <a href="#/docs/app/guides/authentication#optimistic-checks-with-proxy-optional">Proxy</a>).</li>
</ol>
<p>For example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/session.ts"'><code>import { cookies } from 'next/headers'
import { db } from '@/app/lib/db'
import { encrypt } from '@/app/lib/session'

export async function createSession(id: number) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

  // 1. Create a session in the database
  const data = await db
    .insert(sessions)
    .values({
      userId: id,
      expiresAt,
    })
    // Return the session ID
    .returning({ id: sessions.id })

  const sessionId = data[0].id

  // 2. Encrypt the session ID
  const session = await encrypt({ sessionId, expiresAt })

  // 3. Store the session in cookies for optimistic auth checks
  const cookieStore = await cookies()
  cookieStore.set('session', session, {
    httpOnly: true,
    secure: true,
    expires: expiresAt,
    sameSite: 'lax',
    path: '/',
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/session.js"'><code>import { cookies } from 'next/headers'
import { db } from '@/app/lib/db'
import { encrypt } from '@/app/lib/session'

export async function createSession(id) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

  // 1. Create a session in the database
  const data = await db
    .insert(sessions)
    .values({
      userId: id,
      expiresAt,
    })
    // Return the session ID
    .returning({ id: sessions.id })

  const sessionId = data[0].id

  // 2. Encrypt the session ID
  const session = await encrypt({ sessionId, expiresAt })

  // 3. Store the session in cookies for optimistic auth checks
  const cookieStore = await cookies()
  cookieStore.set('session', session, {
    httpOnly: true,
    secure: true,
    expires: expiresAt,
    sameSite: 'lax',
    path: '/',
  })
}</code></pre>
<blockquote>
<p><strong>Tips:</strong></p>
<ul>
<li>For faster access, you may consider adding server caching for the lifetime of the session. You can also keep the session data in your primary database, and combine data requests to reduce the number of queries.</li>
<li>You may opt to use database sessions for more advanced use cases, such as keeping track of the last time a user logged in, or number of active devices, or give users the ability to log out of all devices.</li>
</ul>
</blockquote>
<p>After implementing session management, you'll need to add authorization logic to control what users can access and do within your application. Continue to the <a href="#/docs/app/guides/authentication#authorization">Authorization</a> section to learn more.</p>
<h2 id="authorization">Authorization</h2>
<p>Once a user is authenticated and a session is created, you can implement authorization to control what the user can access and do within your application.</p>
<p>There are two main types of authorization checks:</p>
<ol>
<li><strong>Optimistic</strong>: Checks if the user is authorized to access a route or perform an action using the session data stored in the cookie. These checks are useful for quick operations, such as showing/hiding UI elements or redirecting users based on permissions or roles.</li>
<li><strong>Secure</strong>: Checks if the user is authorized to access a route or perform an action using the session data stored in the database. These checks are more secure and are used for operations that require access to sensitive data or actions.</li>
</ol>
<p>For both cases, we recommend:</p>
<ul>
<li>Creating a <a href="#/docs/app/guides/authentication#creating-a-data-access-layer-dal">Data Access Layer</a> to centralize your authorization logic</li>
<li>Using <a href="#/docs/app/guides/authentication#using-data-transfer-objects-dto">Data Transfer Objects (DTO)</a> to only return the necessary data</li>
<li>Optionally use <a href="#/docs/app/guides/authentication#optimistic-checks-with-proxy-optional">Proxy</a> to perform optimistic checks.</li>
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
<p>While Proxy can be useful for initial checks, it should not be your only line of defense in protecting your data. The majority of security checks should be performed as close as possible to your data source, see <a href="#/docs/app/guides/authentication#creating-a-data-access-layer-dal">Data Access Layer</a> for more information.</p>
<blockquote>
<p><strong>Tips:</strong></p>
<ul>
<li>In Proxy, you can also read cookies using <code>req.cookies.get('session')?.value</code>.</li>
<li>Proxy uses the Node.js runtime, check if your Auth library and session management library are compatible.</li>
<li>You can use the <code>matcher</code> property in the Proxy to specify which routes Proxy should run on. Although, for auth, it's recommended Proxy runs on all routes.</li>
</ul>
</blockquote>
<h3 id="creating-a-data-access-layer-dal">Creating a Data Access Layer (DAL)</h3>
<p>We recommend creating a DAL to centralize your data requests and authorization logic.</p>
<p>The DAL should include a function that verifies the user's session as they interact with your application. At the very least, the function should check if the session is valid, then redirect or return the user information needed to make further requests.</p>
<p>For example, create a separate file for your DAL that includes a <code>verifySession()</code> function. Then use React's <a href="https://react.dev/reference/react/cache">cache</a> API to memoize the return value of the function during a React render pass:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/dal.ts"'><code>import 'server-only'

import { cache } from 'react'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { decrypt } from '@/app/lib/session'

export const verifySession = cache(async () =&gt; {
  const cookie = (await cookies()).get('session')?.value
  const session = await decrypt(cookie)

  if (!session?.userId) {
    redirect('/login')
  }

  return { isAuth: true, userId: session.userId }
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/dal.js"'><code>import 'server-only'

import { cache } from 'react'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { decrypt } from '@/app/lib/session'

export const verifySession = cache(async () =&gt; {
  const cookie = (await cookies()).get('session')?.value
  const session = await decrypt(cookie)

  if (!session.userId) {
    redirect('/login')
  }

  return { isAuth: true, userId: session.userId }
})</code></pre>
<p>You can then invoke the <code>verifySession()</code> function in your data requests, Server Actions, and Route Handlers:</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>React's <a href="https://react.dev/reference/react/cache"><code>cache</code></a> deduplicates within a React render pass. Server Actions and Route Handlers are not part of a render pass, so the wrapper does nothing and every call runs the function.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/dal.ts"'><code>export const getUser = cache(async () =&gt; {
  const session = await verifySession()
  if (!session) return null

  try {
    const data = await db.query.users.findMany({
      where: eq(users.id, session.userId),
      // Explicitly return the columns you need rather than the whole user object
      columns: {
        id: true,
        name: true,
        email: true,
      },
    })

    const user = data[0]

    return user
  } catch (error) {
    console.log('Failed to fetch user')
    return null
  }
})</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/lib/dal.js"'><code>export const getUser = cache(async () =&gt; {
  const session = await verifySession()
  if (!session) return null

  try {
    const data = await db.query.users.findMany({
      where: eq(users.id, session.userId),
      // Explicitly return the columns you need rather than the whole user object
      columns: {
        id: true,
        name: true,
        email: true,
      },
    })

    const user = data[0]

    return user
  } catch (error) {
    console.log('Failed to fetch user')
    return null
  }
})</code></pre>
<blockquote>
<p><strong>Tip:</strong></p>
<ul>
<li>A DAL can be used to protect data fetched at request time. However, for static routes that share data between users, data will be fetched at build time and not at request time. Use <a href="#/docs/app/guides/authentication#optimistic-checks-with-proxy-optional">Proxy</a> to protect static routes.</li>
<li>For secure checks, you can check if the session is valid by comparing the session ID with your database. Use React's <a href="https://react.dev/reference/react/cache">cache</a> function to avoid unnecessary duplicate requests to the database during a render pass.</li>
<li>You may wish to consolidate related data requests in a JavaScript class that runs <code>verifySession()</code> before any methods.</li>
</ul>
</blockquote>
<h3 id="using-data-transfer-objects-dto">Using Data Transfer Objects (DTO)</h3>
<p>When retrieving data, it's recommended you return only the necessary data that will be used in your application, and not entire objects. For example, if you're fetching user data, you might only return the user's ID and name, rather than the entire user object which could contain passwords, phone numbers, etc.</p>
<p>However, if you have no control over the returned data structure, or are working in a team where you want to avoid whole objects being passed to the client, you can use strategies such as specifying what fields are safe to be exposed to the client.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/lib/dto.ts"'><code>import 'server-only'
import { getUser } from '@/app/lib/dal'

function canSeeUsername(viewer: User) {
  return true
}

function canSeePhoneNumber(viewer: User, team: string) {
  return viewer.isAdmin || team === viewer.team
}

export async function getProfileDTO(slug: string) {
  const data = await db.query.users.findMany({
    where: eq(users.slug, slug),
    // Return specific columns here
  })
  const user = data[0]

  const currentUser = await getUser(user.id)

  // Or return only what's specific to the query here
  return {
    username: canSeeUsername(currentUser) ? user.username : null,
    phonenumber: canSeePhoneNumber(currentUser, user.team)
      ? user.phonenumber
      : null,
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/dto.js"'><code>import 'server-only'
import { getUser } from '@/app/lib/dal'

function canSeeUsername(viewer) {
  return true
}

function canSeePhoneNumber(viewer, team) {
  return viewer.isAdmin || team === viewer.team
}

export async function getProfileDTO(slug) {
  const data = await db.query.users.findMany({
    where: eq(users.slug, slug),
    // Return specific columns here
  })
  const user = data[0]

  const currentUser = await getUser(user.id)

  // Or return only what's specific to the query here
  return {
    username: canSeeUsername(currentUser) ? user.username : null,
    phonenumber: canSeePhoneNumber(currentUser, user.team)
      ? user.phonenumber
      : null,
  }
}</code></pre>
<p>By centralizing your data requests and authorization logic in a DAL and using DTOs, you can ensure that all data requests are secure and consistent, making it easier to maintain, audit, and debug as your application scales.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>There are a couple of different ways you can define a DTO, from using <code>toJSON()</code>, to individual functions like the example above, or JS classes. Since these are JavaScript patterns and not a React or Next.js feature, we recommend doing some research to find the best pattern for your application.</li>
<li>Learn more about security best practices in our <a href="https://nextjs.org/blog/security-nextjs-server-components-actions">Security in Next.js article</a>.</li>
</ul>
</blockquote>
<h3 id="server-components">Server Components</h3>
<p>Auth check in <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a> are useful for role-based access. For example, to conditionally render components based on the user's role:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { verifySession } from '@/app/lib/dal'

export default async function Dashboard() {
  const session = await verifySession()
  const userRole = session?.role // Assuming 'role' is part of the session object

  if (userRole === 'admin') {
    return &lt;AdminDashboard /&gt;
  } else if (userRole === 'user') {
    return &lt;UserDashboard /&gt;
  } else {
    redirect('/login')
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.jsx"'><code>import { verifySession } from '@/app/lib/dal'

export default async function Dashboard() {
  const session = await verifySession()
  const userRole = session?.role // Assuming 'role' is part of the session object

  if (userRole === 'admin') {
    return &lt;AdminDashboard /&gt;
  } else if (userRole === 'user') {
    return &lt;UserDashboard /&gt;
  } else {
    redirect('/login')
  }
}</code></pre>
<p>In the example, we use the <code>verifySession()</code> function from our DAL to check for 'admin', 'user', and unauthorized roles. This pattern ensures that each user interacts only with components appropriate to their role.</p>
<h3 id="layouts-and-auth-checks">Layouts and auth checks</h3>
<p>Due to <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">Partial Rendering</a>, be cautious when doing checks in <a href="#/docs/app/api-reference/file-conventions/layout">Layouts</a> as these don't re-render on navigation, meaning the user session won't be checked on every route change.</p>
<p>A layout also does not control whether the rest of the route renders. Route segments and <a href="#/docs/app/api-reference/file-conventions/parallel-routes#conditional-routes">parallel route slots</a> are rendered by the router, so a layout that hides or swaps them does not stop them from running or from appearing in the <a href="#/docs/app/glossary#rsc-payload">RSC Payload</a>.</p>
<p>Instead, you should do the checks close to your data source or the component that'll be conditionally rendered.</p>
<p>For example, consider a shared layout that fetches the user data and displays the user image in a nav. Instead of doing the auth check in the layout, you should fetch the user data (<code>getUser()</code>) in the layout and do the auth check in your <a href="#/docs/app/guides/authentication#creating-a-data-access-layer-dal">DAL</a>.</p>
<p>This guarantees that wherever <code>getUser()</code> is called within your application, the auth check is performed, and prevents developers from forgetting to check that the user is authorized to access the data.</p>
<h4 id="auth-and-streaming">Auth and streaming</h4>
<p>Session and user data often appear in shell UI (header, nav) that repeats across routes. A top-level <code>await</code> on <code>cookies()</code>, <code>headers()</code>, or the DAL in a layout delays the first streamed chunk for that segment and holds <code>{children}</code> behind that work.</p>
<p>If only part of the shell needs session data (for example, a user menu), move the <code>await</code> into a nested Server Component and wrap it in <code>&lt;Suspense&gt;</code> so the rest of the page streams first. See <a href="#/docs/app/guides/streaming#push-dynamic-access-down">Push dynamic access down</a> for the pattern.</p>
<p>Client Components can't import the DAL. Run <code>verifySession()</code>, <code>getUser()</code>, or similar in a parent Server Component, then pass data to client children as props or through a context provider. For that pattern, see <a href="#/docs/app/guides/single-page-applications#using-reacts-use-within-a-context-provider">Using React's <code>use</code> within a Context Provider</a>, and use React's <a href="https://react.dev/reference/react/experimental_taintUniqueValue"><code>taintUniqueValue</code></a> API to keep sensitive session fields from reaching the client.</p>
<h4 id="auth-checks-in-page-components">Auth checks in page components</h4>
<p>For example, in a dashboard page, you can verify the user session and fetch the user data:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { verifySession } from '@/app/lib/dal'

export default async function DashboardPage() {
  const session = await verifySession()

  // Fetch user-specific data from your database or data source
  const user = await getUserData(session.userId)

  return (
    &lt;div&gt;
      &lt;h1&gt;Welcome, {user.name}&lt;/h1&gt;
      {/* Dashboard content */}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.jsx"'><code>import { verifySession } from '@/app/lib/dal'

export default async function DashboardPage() {
  const session = await verifySession()

  // Fetch user-specific data from your database or data source
  const user = await getUserData(session.userId)

  return (
    &lt;div&gt;
      &lt;h1&gt;Welcome, {user.name}&lt;/h1&gt;
      {/* Dashboard content */}
    &lt;/div&gt;
  )
}</code></pre>
<h4 id="auth-checks-in-leaf-components">Auth checks in leaf components</h4>
<p>You can also perform auth checks in leaf components that conditionally render UI elements based on user permissions. For example, a component that displays admin-only actions:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/admin-actions.tsx"'><code>import { verifySession } from '@/app/lib/dal'

export default async function AdminActions() {
  const session = await verifySession()
  const userRole = session?.role

  if (userRole !== 'admin') {
    return null
  }

  return (
    &lt;div&gt;
      &lt;button&gt;Delete User&lt;/button&gt;
      &lt;button&gt;Edit Settings&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/admin-actions.jsx"'><code>import { verifySession } from '@/app/lib/dal'

export default async function AdminActions() {
  const session = await verifySession()
  const userRole = session?.role

  if (userRole !== 'admin') {
    return null
  }

  return (
    &lt;div&gt;
      &lt;button&gt;Delete User&lt;/button&gt;
      &lt;button&gt;Edit Settings&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>This pattern allows you to show or hide UI elements based on user permissions while ensuring the auth check happens at render time in each component.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>A common pattern in SPAs is to <code>return null</code> in a layout or a top-level component if a user is not authorized. This pattern is <strong>not recommended</strong> since Next.js applications have multiple entry points, which will not prevent nested route segments and Server Actions from being accessed.</li>
<li>Ensure that any Server Actions called from these components also perform their own authorization checks, as client-side UI restrictions alone are not sufficient for security.</li>
</ul>
</blockquote>
<h3 id="server-actions">Server Actions</h3>
<p>Treat <a href="#/docs/app/guides/server-actions">Server Actions</a> with the same security considerations as public-facing API endpoints, and verify if the user is allowed to perform a mutation.</p>
<p>In the example below, we check the user's role before allowing the action to proceed:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/actions.ts"'><code>'use server'
import { verifySession } from '@/app/lib/dal'

export async function serverAction(formData: FormData) {
  const session = await verifySession()
  const userRole = session?.role

  // Return early if user is not authorized to perform the action
  if (userRole !== 'admin') {
    return null
  }

  // Proceed with the action for authorized users
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/actions.js"'><code>'use server'
import { verifySession } from '@/app/lib/dal'

export async function serverAction() {
  const session = await verifySession()
  const userRole = session?.role

  // Return early if user is not authorized to perform the action
  if (userRole !== 'admin') {
    return null
  }

  // Proceed with the action for authorized users
}</code></pre>
<h3 id="route-handlers">Route Handlers</h3>
<p>Treat <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> with the same security considerations as public-facing API endpoints, and verify if the user is allowed to access the Route Handler.</p>
<p>For example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/route.ts"'><code>import { verifySession } from '@/app/lib/dal'

export async function GET() {
  // User authentication and role verification
  const session = await verifySession()

  // Check if the user is authenticated
  if (!session) {
    // User is not authenticated
    return new Response(null, { status: 401 })
  }

  // Check if the user has the 'admin' role
  if (session?.role !== 'admin') {
    // User is authenticated but does not have the right permissions
    return new Response(null, { status: 403 })
  }

  // Continue for authorized users
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/route.js"'><code>import { verifySession } from '@/app/lib/dal'

export async function GET() {
  // User authentication and role verification
  const session = await verifySession()

  // Check if the user is authenticated
  if (!session) {
    // User is not authenticated
    return new Response(null, { status: 401 })
  }

  // Check if the user has the 'admin' role
  if (session?.role !== 'admin') {
    // User is authenticated but does not have the right permissions
    return new Response(null, { status: 403 })
  }

  // Continue for authorized users
}</code></pre>
<p>The example above demonstrates a Route Handler with a two-tier security check. It first checks for an active session, and then verifies if the logged-in user is an 'admin'.</p>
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
