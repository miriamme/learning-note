registerDocument("/docs/app/api-reference/config/next-config-js/taint", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<h2 id="usage">사용법</h2>
<p><code>taint</code> 옵션은 객체와 값을 <code>taint</code>ing 실험 React API를 지원할 수 있습니다. 이 기능은 실수로 클라이언트에게 전달되는 민감한 데이터를 방지하는 데 도움이됩니다. 활성화되면 다음을 사용할 수 있습니다.</p>
<ul>
<li><a href="https://react.dev/reference/react/experimental_taintObjectReference">experimental_taintObjectReference</a> taint 개체 참조.</li>
<li><a href="https://react.dev/reference/react/experimental_taintUniqueValue">experimental_taintUniqueValue</a>은 독특한 가치를 갖게 합니다.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>이 플래그를 활성화하면 React <code>experimental</code> 채널을 <code>app</code> 디렉터리에 활성화하고 <code>process.env</code>를 taints로 하면 클라이언트 컴포넌트에 전체를 전달할 수 없습니다.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    taint: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    taint: true,
  },
}

module.exports = nextConfig</code></pre>
<blockquote>
<p><strong>Warning:</strong></p>
<p>taint API에 의존하지 마십시오. taint API는 클라이언트에 민감한 데이터를 방지하기 위해 유일한 메커니즘으로 의존하지 않습니다. 보안 권장 사항을 참조하십시오. <a href="https://nextjs.org/blog/security-nextjs-server-components-actions">↗ security recommendations</a></p>
</blockquote>
<p>taint APIs는 서버 클라이언트 경계를 통과 할 수 없습니다 선언적으로 명시적으로 표시된 데이터에 의해, 를 무시할 수 있습니다. 객체 또는 값이 전달되면 Server-Client 경계를 통해 React가 오류를 발생시킵니다.</p>
<p>이 경우에 도움이 됩니다:</p>
<ul>
<li>데이터를 읽는 방법은 통제 중입니다.</li>
<li>당신은 당신이에 의해 정의되지 않는 민감한 데이터 모양과 함께 작동해야</li>
<li>민감한 데이터는 Server Component 렌더링 중에 액세스됩니다.</li>
</ul>
<p>데이터와 API를 모델링하는 것이 좋습니다. 민감한 데이터가 필요하지 않은 상황에 반환되지 않습니다.</p>
<h2 id="caveats">동굴</h2>
<ul>
<li>Tainting은 참조로 객체를 추적 할 수 있습니다. 객체를 복사하면 API에 의해 주어진 모든 보증을 잃는 것은 불확실한 버전을 생성합니다. 복사본을 taint해야 합니다.</li>
<li><code>process.env</code> taint는 객체 참조에만 적용됩니다. <code>process.env.MY_VAR</code>와 같은 개별 변수를 읽고 클라이언트 컴포넌트에 결과를 전달하는 것은 <code>{ ...process.env }</code>와 같은 복사를 전달하는 것과 같이 비범죄가 없습니다.</li>
<li>타인트는 tainted 값에서 파생된 데이터의 추적을 유지할 수 없습니다. 또한 파생된 값을 taint해야 합니다.</li>
<li>값은 평생 참조가 범위 내에서 오래 유지됩니다. 자세한 내용은 <code>experimental_taintUniqueValue</code> 매개 변수 참조를 참조하십시오. <a href="https://react.dev/reference/react/experimental_taintUniqueValue#parameters">↗ experimental_taintUniqueValue parameters reference</a></li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="tainting-an-object-reference">객체 참조를 Tainting</h3>
<p>이 경우 <code>getUserDetails</code> 함수는 주어진 사용자에 대한 데이터를 반환합니다. 우리는 사용자 객체 참조를 유지하므로 Server-Client 경계를 넘을 수 없습니다. 예를 들어, assuming <code>UserCard</code>는 클라이언트 컴포넌트입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang="ts"><code>import { experimental_taintObjectReference } from 'react'

async function getUserDetails(id: string): Promise&lt;UserDetails&gt; {
  const user = await db.queryUserById(id)

  experimental_taintObjectReference(
    'Do not use the entire user info object. Instead, select only the fields you need.',
    user
  )

  return user
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang="js"><code>import { experimental_taintObjectReference } from 'react'

async function getUserDetails(id) {
  const user = await db.queryUserById(id)

  experimental_taintObjectReference(
    'Do not use the entire user info object. Instead, select only the fields you need.',
    user
  )

  return user
}</code></pre>
<p>우리는 여전히 <code>userDetails</code> 객체를 tainted에서 개별 필드에 액세스 할 수 있습니다.</p>
<pre data-lang='tsx filename="app/contact/page.tsx tab="TypeScript"'><code>export async function ContactPage({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params
  const userDetails = await getUserDetails(id)

  return (
    &lt;UserCard
      firstName={userDetails.firstName}
      lastName={userDetails.lastName}
    /&gt;
  )
}</code></pre>
<pre data-lang='jsx filename="app/contact/page.js tab="JavaScript"'><code>export async function ContactPage({ params }) {
  const { id } = await params
  const userDetails = await getUserDetails(id)

  return (
    &lt;UserCard
      firstName={userDetails.firstName}
      lastName={userDetails.lastName}
    /&gt;
  )
}</code></pre>
<p>이제 Client Component에 전체 객체를 전달하면 오류를 발생시킵니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang="tsx"><code>export async function ContactPage({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const userDetails = await getUserDetails(id)

  // Throws an error
  return &lt;UserCard user={userDetails} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang="jsx"><code>export async function ContactPage({ params }) {
  const { id } = await params
  const userDetails = await getUserDetails(id)

  // Throws an error
  return &lt;UserCard user={userDetails} /&gt;
}</code></pre>
<h3 id="tainting-a-unique-value">독특한 가치를 타는</h3>
<p>이 경우 <code>configService.getConfigDetails</code>에 통화를 기다리는 서버 구성에 액세스 할 수 있습니다. 그러나 시스템 구성에는 클라이언트에 노출하지 않는 <code>SERVICE_API_KEY</code>가 포함되어 있습니다.</p>
<p><code>config.SERVICE_API_KEY</code> 값을 taint 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang="ts"><code>import { experimental_taintUniqueValue } from 'react'

async function getSystemConfig(): Promise&lt;SystemConfig&gt; {
  const config = await configService.getConfigDetails()

  experimental_taintUniqueValue(
    'Do not pass configuration tokens to the client',
    config,
    config.SERVICE_API_KEY
  )

  return config
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang="js"><code>import { experimental_taintUniqueValue } from 'react'

async function getSystemConfig() {
  const config = await configService.getConfigDetails()

  experimental_taintUniqueValue(
    'Do not pass configuration tokens to the client',
    config,
    config.SERVICE_API_KEY
  )

  return config
}</code></pre>
<p><code>systemConfig</code> 객체의 다른 속성에 접근할 수 있습니다.</p>
<pre data-lang="tsx"><code>export async function Dashboard() {
  const systemConfig = await getSystemConfig()

  return &lt;ClientDashboard version={systemConfig.SERVICE_API_VERSION} /&gt;
}</code></pre>
<p>그러나 <code>SERVICE_API_KEY</code>을 <code>ClientDashboard</code>로 전달하면 오류가 발생했습니다.</p>
<pre data-lang="tsx"><code>export async function Dashboard() {
  const systemConfig = await getSystemConfig()
  // Someone makes a mistake in a PR
  const version = systemConfig.SERVICE_API_KEY

  return &lt;ClientDashboard version={version} /&gt;
}</code></pre>
<p><code>systemConfig.SERVICE_API_KEY</code>은 새로운 변수로 할당됩니다. 클라이언트 컴포넌트에 전달하면 오류를 발생시킵니다.</p>
<p>tainted 독특한 가치에서 파생 된 값은 클라이언트에 노출됩니다.</p>
<pre data-lang="tsx"><code>export async function Dashboard() {
  const systemConfig = await getSystemConfig()
  // Someone makes a mistake in a PR
  const version = \`version::\${systemConfig.SERVICE_API_KEY}\`

  return &lt;ClientDashboard version={version} /&gt;
}</code></pre>
<p><code>getSystemConfig</code>에 의해 반환된 데이터에서 Service_API_KEY를 제거하는 것이 더 나은 방법입니다.</p>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<h2 id="usage">Usage</h2>
<p>The <code>taint</code> option enables support for experimental React APIs for tainting objects and values. This feature helps prevent sensitive data from being accidentally passed to the client. When enabled, you can use:</p>
<ul>
<li><a href="https://react.dev/reference/react/experimental_taintObjectReference"><code>experimental_taintObjectReference</code></a> taint objects references.</li>
<li><a href="https://react.dev/reference/react/experimental_taintUniqueValue"><code>experimental_taintUniqueValue</code></a> to taint unique values.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Activating this flag also enables the React <code>experimental</code> channel for <code>app</code> directory, and taints <code>process.env</code> so it cannot be passed whole to a Client Component.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    taint: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    taint: true,
  },
}

module.exports = nextConfig</code></pre>
<blockquote>
<p><strong>Warning:</strong></p>
<p>Do not rely on the taint API as your only mechanism to prevent exposing sensitive data to the client. See our <a href="https://nextjs.org/blog/security-nextjs-server-components-actions">security recommendations</a>.</p>
</blockquote>
<p>The taint APIs allows you to be defensive, by declaratively and explicitly marking data that is not allowed to pass through the Server-Client boundary. When an object or value, is passed through the Server-Client boundary, React throws an error.</p>
<p>This is helpful for cases where:</p>
<ul>
<li>The methods to read data are out of your control</li>
<li>You have to work with sensitive data shapes not defined by you</li>
<li>Sensitive data is accessed during Server Component rendering</li>
</ul>
<p>It is recommended to model your data and APIs so that sensitive data is not returned to contexts where it is not needed.</p>
<h2 id="caveats">Caveats</h2>
<ul>
<li>Tainting can only keep track of objects by reference. Copying an object creates an untainted version, which loses all guarantees given by the API. You'll need to taint the copy.</li>
<li>The built-in <code>process.env</code> taint applies to the object reference only. Reading individual variables such as <code>process.env.MY_VAR</code> and passing the resulting string to a Client Component is unaffected, as is passing a copy like <code>{ ...process.env }</code>.</li>
<li>Tainting cannot keep track of data derived from a tainted value. You also need to taint the derived value.</li>
<li>Values are tainted for as long as their lifetime reference is within scope. See the <a href="https://react.dev/reference/react/experimental_taintUniqueValue#parameters"><code>experimental_taintUniqueValue</code> parameters reference</a>, for more information.</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="tainting-an-object-reference">Tainting an object reference</h3>
<p>In this case, the <code>getUserDetails</code> function returns data about a given user. We taint the user object reference, so that it cannot cross a Server-Client boundary. For example, assuming <code>UserCard</code> is a Client Component.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang="ts"><code>import { experimental_taintObjectReference } from 'react'

async function getUserDetails(id: string): Promise&lt;UserDetails&gt; {
  const user = await db.queryUserById(id)

  experimental_taintObjectReference(
    'Do not use the entire user info object. Instead, select only the fields you need.',
    user
  )

  return user
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang="js"><code>import { experimental_taintObjectReference } from 'react'

async function getUserDetails(id) {
  const user = await db.queryUserById(id)

  experimental_taintObjectReference(
    'Do not use the entire user info object. Instead, select only the fields you need.',
    user
  )

  return user
}</code></pre>
<p>We can still access individual fields from the tainted <code>userDetails</code> object.</p>
<pre data-lang='tsx filename="app/contact/page.tsx tab="TypeScript"'><code>export async function ContactPage({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params
  const userDetails = await getUserDetails(id)

  return (
    &lt;UserCard
      firstName={userDetails.firstName}
      lastName={userDetails.lastName}
    /&gt;
  )
}</code></pre>
<pre data-lang='jsx filename="app/contact/page.js tab="JavaScript"'><code>export async function ContactPage({ params }) {
  const { id } = await params
  const userDetails = await getUserDetails(id)

  return (
    &lt;UserCard
      firstName={userDetails.firstName}
      lastName={userDetails.lastName}
    /&gt;
  )
}</code></pre>
<p>Now, passing the entire object to the Client Component will throw an error.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang="tsx"><code>export async function ContactPage({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const userDetails = await getUserDetails(id)

  // Throws an error
  return &lt;UserCard user={userDetails} /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang="jsx"><code>export async function ContactPage({ params }) {
  const { id } = await params
  const userDetails = await getUserDetails(id)

  // Throws an error
  return &lt;UserCard user={userDetails} /&gt;
}</code></pre>
<h3 id="tainting-a-unique-value">Tainting a unique value</h3>
<p>In this case, we can access the server configuration by awaiting calls to <code>configService.getConfigDetails</code>. However, the system configuration contains the <code>SERVICE_API_KEY</code> that we don't want to expose to clients.</p>
<p>We can taint the <code>config.SERVICE_API_KEY</code> value.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang="ts"><code>import { experimental_taintUniqueValue } from 'react'

async function getSystemConfig(): Promise&lt;SystemConfig&gt; {
  const config = await configService.getConfigDetails()

  experimental_taintUniqueValue(
    'Do not pass configuration tokens to the client',
    config,
    config.SERVICE_API_KEY
  )

  return config
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang="js"><code>import { experimental_taintUniqueValue } from 'react'

async function getSystemConfig() {
  const config = await configService.getConfigDetails()

  experimental_taintUniqueValue(
    'Do not pass configuration tokens to the client',
    config,
    config.SERVICE_API_KEY
  )

  return config
}</code></pre>
<p>We can still access other properties of the <code>systemConfig</code> object.</p>
<pre data-lang="tsx"><code>export async function Dashboard() {
  const systemConfig = await getSystemConfig()

  return &lt;ClientDashboard version={systemConfig.SERVICE_API_VERSION} /&gt;
}</code></pre>
<p>However, passing <code>SERVICE_API_KEY</code> to <code>ClientDashboard</code> throws an error.</p>
<pre data-lang="tsx"><code>export async function Dashboard() {
  const systemConfig = await getSystemConfig()
  // Someone makes a mistake in a PR
  const version = systemConfig.SERVICE_API_KEY

  return &lt;ClientDashboard version={version} /&gt;
}</code></pre>
<p>Note that, even though, <code>systemConfig.SERVICE_API_KEY</code> is reassigned to a new variable. Passing it to a Client Component still throws an error.</p>
<p>Whereas, a value derived from a tainted unique value, will be exposed to the client.</p>
<pre data-lang="tsx"><code>export async function Dashboard() {
  const systemConfig = await getSystemConfig()
  // Someone makes a mistake in a PR
  const version = \`version::\${systemConfig.SERVICE_API_KEY}\`

  return &lt;ClientDashboard version={version} /&gt;
}</code></pre>
<p>A better approach is to remove <code>SERVICE_API_KEY</code> from the data returned by <code>getSystemConfig</code>.</p>
`
})
