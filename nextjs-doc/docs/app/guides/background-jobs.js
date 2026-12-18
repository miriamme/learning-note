registerDocument("/docs/app/guides/background-jobs", {
  ko: `<p>일부 작업은 사용자 대기를하지 않아야합니다. 녹음 분석, 이메일, 처리 업로드, AI 모델을 호출, 또는 다른 서비스로 데이터를 동기화. Next.js는 요청 외부에서 작동 할 수 있는 두 가지 방법을 제공합니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/after">after</a>은 콜백 <code>after</code>을 실행하여 응답이 전송됩니다.</li>
<li><a href="https://workflow-sdk.dev">Workflow SDK</a>는 큐에 배경 작업을 실행하고, retries는 단계가 실패하고, 진행 상황을 저장하므로 작업이 충돌과 배포를 통해 종료됩니다.</li>
</ul>
<p>이 가이드는 각을 사용할 때 보여지고, Next.js 애플리케이션에서 Workflow SDK를 설정하는 방법.</p>
<p>작업 흐름의 진행 상황을 페이지에 스트림하는 완벽한 앱을 통해 작업 흐름 예제를 참조하십시오. <a href="https://github.com/vercel/next.js/tree/canary/examples/workflow">↗ Workflow example</a></p>
<h2 id="choosing-an-approach">접근 방식을 선택</h2>
<table>
<thead>
<tr>
<th></th>
<th><code>after</code></th>
<th>Workflow SDK</th>
</tr>
</thead>
<tbody><tr>
<td>어디 실행</td>
<td>같은 요청에서 응답이 전송 된 후</td>
<td>큐에, 그것을 시작 하는 요청 밖에</td>
</tr>
<tr>
<td>어떻게 실행할 수 있습니다</td>
<td>경로의 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/maxDuration">maxDuration</a>까지</td>
<td>분, 일, 또는 달, 단계로 분할</td>
</tr>
<tr>
<td>뭔가 실패 할 때</td>
<td>콜백은 실패하고 작업이 손실됩니다.</td>
<td>실패한 단계의 반향, 및 완료된 단계는 반복되지 않습니다</td>
</tr>
<tr>
<td>충돌과 배포</td>
<td>완료되지 않은 작업은 손실</td>
<td>마지막 완료 단계에서 작업 이력서</td>
</tr>
<tr>
<td><strong>Visibility</strong></td>
<td>당신의 자신의 로깅</td>
<td>각 뛰기, 단계 및 재발은 기록되고 검열될 수 있습니다</td>
</tr>
<tr>
<td>그것</td>
<td>로깅, 분석, 그리고 다른 최고의 노력 부작용</td>
<td>이메일, 결제, 데이터 처리, AI 에이전트 및 다중 단계 프로세스</td>
</tr>
</tbody></table>
<p>엄지의 좋은 규칙: 작업을 잃으면 버그가 될 것입니다, 워크플로우를 사용합니다.</p>
<h2 id="best-effort-work-with-after"><code>after</code>과 함께하는 최고의 노력</h2>
<p>응답을 지연하지 않아야하는 작은 부작용을 위한 <a href="#/docs/app/api-reference/functions/after">after</a>를 사용하십시오:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/posts/route.ts"'><code>import { after } from 'next/server'
import { db } from '@/lib/db'
import { logEvent } from '@/lib/analytics'

export async function POST(request: Request) {
  const post = await db.post.create({ data: await request.json() })

  after(async () =&gt; {
    await logEvent('post_created', { postId: post.id })
  })

  return Response.json(post)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/posts/route.js"'><code>import { after } from 'next/server'
import { db } from '@/lib/db'
import { logEvent } from '@/lib/analytics'

export async function POST(request) {
  const post = await db.post.create({ data: await request.json() })

  after(async () =&gt; {
    await logEvent('post_created', { postId: post.id })
  })

  return Response.json(post)
}</code></pre>
<p><code>after</code>은 최고의 노력입니다. 콜백은 요청대로 동일한 프로세스에서 실행되며 어디에서나 재향 또는 저장되지 않습니다. 작업은 손실됩니다.</p>
<ul>
<li>콜백은 오류를 던졌습니다.</li>
<li>요청은 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/maxDuration">maxDuration</a>에 도달합니다.</li>
<li>서버 또는 서버가 없는 인스턴스 충돌은 스케일링되거나 새 배포로 대체됩니다.</li>
</ul>
<h2 id="durable-work-with-workflow-sdk">Workflow SDK를 사용하여 내구성 있는 작업</h2>
<p><a href="https://workflow-sdk.dev">Workflow SDK</a>는 튼튼한 배경 작업을위한 오픈 소스 라이브러리입니다. 정규 동기화 기능으로 작업을 작성하고 두 개의 지시어로 표시하십시오.</p>
<ul>
<li><code>'use workflow'</code>는 일을 조정하는 기능을 표시합니다.</li>
<li><code>'use step'</code>은 각 작업의 단위를 표시합니다. 단계는 전체 Node.js 액세스와 실행되며 결과가 완료된대로 저장됩니다.</li>
</ul>
<p>단계가 실패하면 Workflow SDK가 그대로 유지됩니다. 프로세스가 중지되면, 작업은 시작 대신 마지막 완료 단계에서 재개합니다.</p>
<h3 id="step-1-install-workflow-sdk">1 단계 : 워크 플로우 SDK 설치</h3>
<p><code>workflow</code> 패키지를 설치하십시오:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add workflow</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install workflow</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add workflow</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add workflow</code></pre>
<p>다음 <code>withWorkflow</code>과 함께 다음 config를 감싸:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'
import { withWorkflow } from 'workflow/next'

const nextConfig: NextConfig = {
  // Your Next.js config
}

export default withWorkflow(nextConfig)</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>const { withWorkflow } = require('workflow/next')

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Your Next.js config
}

module.exports = withWorkflow(nextConfig)</code></pre>
<p><code>withWorkflow</code>은 워크플로를 컴파일하고 <code>/.well-known/workflow/</code> 아래에서 실행되는 경로를 추가합니다. 앱이 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a>를 가지고 있다면, 해당 경로는 다음과 같습니다.</p>
<pre data-lang='ts title="proxy.ts"'><code>export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.well-known/workflow/).*)',
  ],
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>withWorkflow</code>은 빌드 시간에 <code>"use workflow"</code> 및 <code>"use step"</code> 지시어를 처리하고 다른 루트 핸들러와 같은 출력이 실행됩니다. 따라서 다음을 실행할 수 있습니다. Workflow SDK 저장소가 각 플랫폼에서 실행되는 데 디플로이를 참조하십시오. <a href="#/docs/app/guides/background-jobs#deploying">↗ 배포</a></p>
</blockquote>
<h3 id="step-2-write-a-workflow">Step 2: 워크플로우를 작성</h3>
<p>사용자를 표시하는 작업 흐름을 만들고, 환영 이메일을 보내, 후속 3 일 후:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="workflows/onboarding.ts"'><code>import { sleep } from 'workflow'
import { db } from '@/lib/db'
import { sendEmail } from '@/lib/email'

export async function onboardUser(email: string) {
  'use workflow'

  const user = await createUser(email)
  await sendWelcomeEmail(user.email)

  // Pauses the workflow without using any compute
  await sleep('3d')

  await sendFollowUpEmail(user.email)

  return { userId: user.id }
}

async function createUser(email: string) {
  'use step'
  // Upsert, so a retry after a lost result reuses the same user
  return db.user.upsert({
    where: { email },
    create: { email },
    update: {},
  })
}

async function sendWelcomeEmail(email: string) {
  'use step'
  // If the email provider fails, this step is retried
  await sendEmail({ to: email, template: 'welcome' })
}

async function sendFollowUpEmail(email: string) {
  'use step'
  await sendEmail({ to: email, template: 'follow-up' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="workflows/onboarding.js"'><code>import { sleep } from 'workflow'
import { db } from '@/lib/db'
import { sendEmail } from '@/lib/email'

export async function onboardUser(email) {
  'use workflow'

  const user = await createUser(email)
  await sendWelcomeEmail(user.email)

  // Pauses the workflow without using any compute
  await sleep('3d')

  await sendFollowUpEmail(user.email)

  return { userId: user.id }
}

async function createUser(email) {
  'use step'
  // Upsert, so a retry after a lost result reuses the same user
  return db.user.upsert({
    where: { email },
    create: { email },
    update: {},
  })
}

async function sendWelcomeEmail(email) {
  'use step'
  // If the email provider fails, this step is retried
  await sendEmail({ to: email, template: 'welcome' })
}

async function sendFollowUpEmail(email) {
  'use step'
  await sendEmail({ to: email, template: 'follow-up' })
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>워크플로우 기능은 앱 내부의 deterministic Node.js VM에서 실행되며 별도의 머신에 있지 않으며, 해당 상태를 복원하는 것이 재플레이됩니다. 데이터베이스 호출 및 네트워크 요청과 같은 부작용을 단계별로 유지하십시오. <a href="https://workflow-sdk.dev/docs/how-it-works/understanding-directives#workflows-and-steps-primer">Workflows와 단계</a> 참조.</li>
<li>각 단계는 단일 함수 invocation 내에서 실행되므로 플랫폼의 최대 함수 기간보다 더 긴 작업을 분할합니다.</li>
<li>Workflow 인수 및 단계 결과는 저장되므로 serializable이어야 합니다.</li>
<li>단계는 데이터베이스에 쓰기 후 실패한 예를 들어 한 번 이상 실행할 수 있지만 그 결과가 저장되기 전에. 그 실행을 쓰기 그래서 그 런닝은 안전. <a href="https://workflow-sdk.dev/docs/foundations/idempotency">Idempotency</a>를 참조하십시오.</li>
<li>재발행에서 단계를 중지하려면 <a href="https://workflow-sdk.dev/docs/foundations/errors-and-retries">FatalError</a>을 던집니다.</li>
</ul>
</blockquote>
<h3 id="step-3-start-the-workflow">Step 3: 워크플로우를 시작</h3>
<p><a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a> 또는 <a href="#/docs/app/getting-started/mutating-data">Server Function</a>에서 <code>start</code>을 호출합니다. 작업 흐름을 완료하지 않고 쿼리에 작업을 추가하고 즉시 반환합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/signup/route.ts"'><code>import { start } from 'workflow/api'
import { onboardUser } from '@/workflows/onboarding'

export async function POST(request: Request) {
  const { email } = await request.json()
  const run = await start(onboardUser, [email])

  return Response.json({ runId: run.runId })
}</code></pre>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { start } from 'workflow/api'
import { onboardUser } from '@/workflows/onboarding'

export async function signUp(formData: FormData) {
  const email = formData.get('email') as string
  await start(onboardUser, [email])
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/signup/route.js"'><code>import { start } from 'workflow/api'
import { onboardUser } from '@/workflows/onboarding'

export async function POST(request) {
  const { email } = await request.json()
  const run = await start(onboardUser, [email])

  return Response.json({ runId: run.runId })
}</code></pre>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { start } from 'workflow/api'
import { onboardUser } from '@/workflows/onboarding'

export async function signUp(formData) {
  const email = formData.get('email')
  await start(onboardUser, [email])
}</code></pre>
<h3 id="step-4-check-a-runs-status">4 단계 : 실행 상태를 확인</h3>
<p><code>getRun</code>과 함께 실행을 볼 시작으로 <code>runId</code>를 반환합니다. 예를 들어, 페이지가 poll 할 수 있는 Route Handler :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/runs/[runId]/route.ts"'><code>import { getRun } from 'workflow/api'

export async function GET(
  request: Request,
  { params }: RouteContext&lt;'/api/runs/[runId]'&gt;
) {
  const { runId } = await params
  const run = getRun(runId)

  if (!(await run.exists)) {
    return Response.json({ error: 'Run not found' }, { status: 404 })
  }

  return Response.json({ status: await run.status })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/runs/[runId]/route.js"'><code>import { getRun } from 'workflow/api'

export async function GET(request, { params }) {
  const { runId } = await params
  const run = getRun(runId)

  if (!(await run.exists)) {
    return Response.json({ error: 'Run not found' }, { status: 404 })
  }

  return Response.json({ status: await run.status })
}</code></pre>
<p>작업 흐름이 실행되는 동안 UI로 진행을 보내려면 단계의 스트림을 작성하고 <code>run.getReadable()</code>로 읽으십시오. <a href="https://workflow-sdk.dev/docs/foundations/streaming">스트리밍</a>을 참조하십시오.</p>
<h3 id="step-5-wait-for-an-event">5 단계 : 이벤트를 기다립니다</h3>
<p>작업 흐름은 외부가 발생하기까지 일시 중지 할 수 있습니다. 승인 또는 웹훅과 같은. 나중에 재구성 할 수 있는 토큰과 후크를 만들고, 그것을 기다립니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="workflows/refund.ts"'><code>import { createHook } from 'workflow'
import { refundOrder } from '@/lib/payments'

export async function refundRequest(orderId: string) {
  'use workflow'

  const hook = createHook&lt;{ approved: boolean }&gt;({
    token: \`refund:\${orderId}\`,
  })

  // Pauses until the hook is resumed, without using any compute
  const { approved } = await hook

  if (approved) {
    await issueRefund(orderId)
  }
}

async function issueRefund(orderId: string) {
  'use step'
  await refundOrder(orderId)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="workflows/refund.js"'><code>import { createHook } from 'workflow'
import { refundOrder } from '@/lib/payments'

export async function refundRequest(orderId) {
  'use workflow'

  const hook = createHook({
    token: \`refund:\${orderId}\`,
  })

  // Pauses until the hook is resumed, without using any compute
  const { approved } = await hook

  if (approved) {
    await issueRefund(orderId)
  }
}

async function issueRefund(orderId) {
  'use step'
  await refundOrder(orderId)
}</code></pre>
<p><code>resumeHook</code>과 Server Function에서 작업 흐름을 재량합니다. 토큰은 실행을 식별하지만, 호출기를 승인하지 않습니다. 먼저 사용자를 확인하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { resumeHook } from 'workflow/api'
import { verifyAdmin } from '@/lib/auth'

export async function reviewRefund(orderId: string, approved: boolean) {
  await verifyAdmin()
  await resumeHook(\`refund:\${orderId}\`, { approved })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { resumeHook } from 'workflow/api'
import { verifyAdmin } from '@/lib/auth'

export async function reviewRefund(orderId, approved) {
  await verifyAdmin()
  await resumeHook(\`refund:\${orderId}\`, { approved })
}</code></pre>
<p>다른 서비스에서 HTTP 요청을 수신하려면 <a href="https://workflow-sdk.dev/docs/foundations/hooks#understanding-webhooks">webhook</a>을 사용하십시오.</p>
<h2 id="inspecting-runs">검사 실행</h2>
<p>Workflow SDK는 모든 실행, 단계, 재시동 및 수면을 기록합니다. 개발 중에 <code>next dev</code>을 실행하고 로컬 대시보드를 엽니다.</p>
<pre data-lang='bash title="Terminal"'><code>npx workflow web</code></pre>
<p>Vercel에 배포할 때 프로젝트의 대시보드에 나타납니다. 호스팅 제공업체는 워크플로우 전용 대시보드를 가질 수 있습니다.</p>
<h2 id="deploying">배포</h2>
<p>Workflow SDK는 세계로 불리는 Pluggable 백엔드에서 실행 및 큐 작업을 합니다. A World는 배포 어댑터에서 분리됩니다. 어댑터는 다른 Route Handler와 같은 워크플로우 경로와 같은 워크플로우 경로를 배포하고 작업이 할당될 때 그 경로가 호출됩니다. <a href="#/docs/app/getting-started/deploying#adapters">↗ deployment adapter</a></p>
<ul>
<li>Vercel: 필요한 구성이 없습니다. 작업 흐름은 <a href="https://vercel.com/docs/workflows">Vercel Workflow</a>에서 실행됩니다.</li>
<li>Node.js 서버 또는 Docker 컨테이너: 자체 호스팅이 되면 <a href="https://workflow-sdk.dev/worlds/postgres">Postgres World</a>를 사용하세요. 작업자는 <a href="#/docs/app/guides/instrumentation">instrumentation.ts</a>에서 시작하는 긴 실행 프로세스를 필요로합니다. 작업 흐름 실행 경로는 기본적으로 unauthenticated이므로, 앱을 공개적으로 탐험하기 전에 진입 또는 역 프록시에 액세스 할 수 있습니다. <a href="#/docs/app/guides/self-hosting">↗ self-hosting</a> <a href="https://workflow-sdk.dev/worlds/postgres#security">↗ restrict access at your ingress or reverse proxy</a></li>
<li>Serverless 플랫폼: HTTP를 통해 앱을 호출하는 세계를 사용합니다. <a href="https://workflow-sdk.dev/worlds">Worlds</a>를 참조하십시오.</li>
</ul>
<p><code>WORKFLOW_TARGET_WORLD</code> 환경 변수를 가진 세계를 선택하세요. 외부 Vercel, Workflow SDK는 로컬 월드를 사용해서 설정하지 않는 한, 서버의 파일시스템에서 실행하고 개발의 의미입니다.</p>
<h2 id="next-steps">다음 단계</h2>
<p>이 가이드는 기본을 다룹니다. 완전한 앱을 위해 Workflow 예제를 참조하십시오. 자세한 내용은 Workflow SDK 문서 참조: <a href="https://github.com/vercel/next.js/tree/canary/examples/workflow">↗ Workflow example</a> <a href="https://workflow-sdk.dev/docs">↗ Workflow SDK documentation</a></p>
<ul>
<li><a href="https://workflow-sdk.dev/docs/foundations/workflows-and-steps">Workflows와 단계</a></li>
<li><a href="https://workflow-sdk.dev/docs/foundations/errors-and-retries">오류와 재향</a></li>
<li><a href="https://workflow-sdk.dev/docs/foundations/hooks">Hooks 및 webhooks</a></li>
<li><a href="https://workflow-sdk.dev/docs/foundations/idempotency">Idempotency</a></li>
<li><code>withWorkflow</code> 옵션, <code>basePath</code> 및 경로 접두사 포함 <a href="https://workflow-sdk.dev/docs/api-reference/workflow-next/with-workflow">↗ withWorkflow options</a></li>
</ul>
<h2 id="api-reference">API 레퍼런스</h2>
<p>이 가이드에서 사용되는 API에 대해 자세히 알아보세요.</p>
<ul>
<li>후에: 기능 후에를 위한 API 참고. <a href="#/docs/app/api-reference/functions/after">↗ after</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/maxDuration">maxDuration</a>: maxDuration 경로 세그먼트 구성 옵션에 대한 API 참조.</li>
</ul>
`,
  en: `<p>Some work should not make the user wait: recording analytics, sending emails, processing uploads, calling AI models, or syncing data with another service. Next.js gives you two ways to run that work outside the request:</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/after"><code>after</code></a> runs a callback after the response is sent, in the same request.</li>
<li><a href="https://workflow-sdk.dev">Workflow SDK</a> runs background jobs on a queue, retries failed steps, and saves progress so a job finishes even across crashes and deployments.</li>
</ul>
<p>This guide shows when to use each, and how to set up Workflow SDK in a Next.js application.</p>
<p>For a complete app that streams a workflow's progress to the page, see the <a href="https://github.com/vercel/next.js/tree/canary/examples/workflow">Workflow example</a>.</p>
<h2 id="choosing-an-approach">Choosing an approach</h2>
<table>
<thead>
<tr>
<th></th>
<th><code>after</code></th>
<th>Workflow SDK</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Where it runs</strong></td>
<td>In the same request, after the response is sent</td>
<td>On a queue, outside the request that started it</td>
</tr>
<tr>
<td><strong>How long it can run</strong></td>
<td>Up to the route's <a href="#/docs/app/api-reference/file-conventions/route-segment-config/maxDuration"><code>maxDuration</code></a></td>
<td>Minutes, days, or months, split into steps</td>
</tr>
<tr>
<td><strong>When something fails</strong></td>
<td>The callback fails and the work is lost</td>
<td>The failed step retries, and completed steps are not repeated</td>
</tr>
<tr>
<td><strong>Crashes and deployments</strong></td>
<td>Work that has not finished is lost</td>
<td>The job resumes from its last completed step</td>
</tr>
<tr>
<td><strong>Visibility</strong></td>
<td>Your own logging</td>
<td>Every run, step, and retry is recorded and can be inspected</td>
</tr>
<tr>
<td><strong>Use it for</strong></td>
<td>Logging, analytics, and other best-effort side effects</td>
<td>Emails, payments, data processing, AI agents, and multi-step processes</td>
</tr>
</tbody></table>
<p>A good rule of thumb: if losing the work would be a bug, use a workflow.</p>
<h2 id="best-effort-work-with-after">Best-effort work with <code>after</code></h2>
<p>Use <a href="#/docs/app/api-reference/functions/after"><code>after</code></a> for small side effects that should not delay the response:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/posts/route.ts"'><code>import { after } from 'next/server'
import { db } from '@/lib/db'
import { logEvent } from '@/lib/analytics'

export async function POST(request: Request) {
  const post = await db.post.create({ data: await request.json() })

  after(async () =&gt; {
    await logEvent('post_created', { postId: post.id })
  })

  return Response.json(post)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/posts/route.js"'><code>import { after } from 'next/server'
import { db } from '@/lib/db'
import { logEvent } from '@/lib/analytics'

export async function POST(request) {
  const post = await db.post.create({ data: await request.json() })

  after(async () =&gt; {
    await logEvent('post_created', { postId: post.id })
  })

  return Response.json(post)
}</code></pre>
<p><code>after</code> is best-effort. The callback runs in the same process as the request and is not retried or saved anywhere. The work is lost when:</p>
<ul>
<li>The callback throws an error.</li>
<li>The request reaches its <a href="#/docs/app/api-reference/file-conventions/route-segment-config/maxDuration"><code>maxDuration</code></a>.</li>
<li>The server or serverless instance crashes, is scaled down, or is replaced by a new deployment.</li>
</ul>
<h2 id="durable-work-with-workflow-sdk">Durable work with Workflow SDK</h2>
<p><a href="https://workflow-sdk.dev">Workflow SDK</a> is an open-source library for durable background jobs. You write a job as a regular async function and mark it with two directives:</p>
<ul>
<li><code>'use workflow'</code> marks the function that coordinates the job.</li>
<li><code>'use step'</code> marks each unit of work. Steps run with full Node.js access, and their results are saved as they complete.</li>
</ul>
<p>When a step fails, Workflow SDK retries it. When the process stops, the job resumes from the last completed step instead of starting over.</p>
<h3 id="step-1-install-workflow-sdk">Step 1: Install Workflow SDK</h3>
<p>Install the <code>workflow</code> package:</p>
<p><strong>pnpm</strong></p>
<pre data-lang="bash"><code>pnpm add workflow</code></pre>
<p><strong>npm</strong></p>
<pre data-lang="bash"><code>npm install workflow</code></pre>
<p><strong>yarn</strong></p>
<pre data-lang="bash"><code>yarn add workflow</code></pre>
<p><strong>bun</strong></p>
<pre data-lang="bash"><code>bun add workflow</code></pre>
<p>Then wrap your Next.js config with <code>withWorkflow</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'
import { withWorkflow } from 'workflow/next'

const nextConfig: NextConfig = {
  // Your Next.js config
}

export default withWorkflow(nextConfig)</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>const { withWorkflow } = require('workflow/next')

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Your Next.js config
}

module.exports = withWorkflow(nextConfig)</code></pre>
<p><code>withWorkflow</code> compiles your workflows and adds the routes that run them under <code>/.well-known/workflow/</code>. If your app has a <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a>, exclude these routes from its matcher:</p>
<pre data-lang='ts title="proxy.ts"'><code>export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.well-known/workflow/).*)',
  ],
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>withWorkflow</code> processes the <code>"use workflow"</code> and <code>"use step"</code> directives at build time, and the output runs like any other Route Handler. So you can deploy your app anywhere Next.js runs. See <a href="#/docs/app/guides/background-jobs#deploying">Deploying</a> for where Workflow SDK stores runs on each platform.</p>
</blockquote>
<h3 id="step-2-write-a-workflow">Step 2: Write a workflow</h3>
<p>Create a workflow that signs up a user, sends a welcome email, and sends a follow-up three days later:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="workflows/onboarding.ts"'><code>import { sleep } from 'workflow'
import { db } from '@/lib/db'
import { sendEmail } from '@/lib/email'

export async function onboardUser(email: string) {
  'use workflow'

  const user = await createUser(email)
  await sendWelcomeEmail(user.email)

  // Pauses the workflow without using any compute
  await sleep('3d')

  await sendFollowUpEmail(user.email)

  return { userId: user.id }
}

async function createUser(email: string) {
  'use step'
  // Upsert, so a retry after a lost result reuses the same user
  return db.user.upsert({
    where: { email },
    create: { email },
    update: {},
  })
}

async function sendWelcomeEmail(email: string) {
  'use step'
  // If the email provider fails, this step is retried
  await sendEmail({ to: email, template: 'welcome' })
}

async function sendFollowUpEmail(email: string) {
  'use step'
  await sendEmail({ to: email, template: 'follow-up' })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="workflows/onboarding.js"'><code>import { sleep } from 'workflow'
import { db } from '@/lib/db'
import { sendEmail } from '@/lib/email'

export async function onboardUser(email) {
  'use workflow'

  const user = await createUser(email)
  await sendWelcomeEmail(user.email)

  // Pauses the workflow without using any compute
  await sleep('3d')

  await sendFollowUpEmail(user.email)

  return { userId: user.id }
}

async function createUser(email) {
  'use step'
  // Upsert, so a retry after a lost result reuses the same user
  return db.user.upsert({
    where: { email },
    create: { email },
    update: {},
  })
}

async function sendWelcomeEmail(email) {
  'use step'
  // If the email provider fails, this step is retried
  await sendEmail({ to: email, template: 'welcome' })
}

async function sendFollowUpEmail(email) {
  'use step'
  await sendEmail({ to: email, template: 'follow-up' })
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The workflow function runs in a deterministic Node.js VM inside your app, not on a separate machine, and is replayed to restore its state. Keep side effects such as database calls and network requests in steps. See <a href="https://workflow-sdk.dev/docs/how-it-works/understanding-directives#workflows-and-steps-primer">Workflows and steps</a>.</li>
<li>Each step runs within a single function invocation, so split work that takes longer than your platform's maximum function duration into several steps.</li>
<li>Workflow arguments and step results are saved, so they must be serializable.</li>
<li>A step can run more than once, for example when it fails after writing to the database but before its result is saved. Write steps so that running them again is safe. See <a href="https://workflow-sdk.dev/docs/foundations/idempotency">Idempotency</a>.</li>
<li>To stop a step from retrying, throw a <a href="https://workflow-sdk.dev/docs/foundations/errors-and-retries"><code>FatalError</code></a>.</li>
</ul>
</blockquote>
<h3 id="step-3-start-the-workflow">Step 3: Start the workflow</h3>
<p>Call <code>start</code> from a <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a> or a <a href="#/docs/app/getting-started/mutating-data">Server Function</a>. It adds the job to the queue and returns right away, without waiting for the workflow to finish:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/signup/route.ts"'><code>import { start } from 'workflow/api'
import { onboardUser } from '@/workflows/onboarding'

export async function POST(request: Request) {
  const { email } = await request.json()
  const run = await start(onboardUser, [email])

  return Response.json({ runId: run.runId })
}</code></pre>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { start } from 'workflow/api'
import { onboardUser } from '@/workflows/onboarding'

export async function signUp(formData: FormData) {
  const email = formData.get('email') as string
  await start(onboardUser, [email])
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/signup/route.js"'><code>import { start } from 'workflow/api'
import { onboardUser } from '@/workflows/onboarding'

export async function POST(request) {
  const { email } = await request.json()
  const run = await start(onboardUser, [email])

  return Response.json({ runId: run.runId })
}</code></pre>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { start } from 'workflow/api'
import { onboardUser } from '@/workflows/onboarding'

export async function signUp(formData) {
  const email = formData.get('email')
  await start(onboardUser, [email])
}</code></pre>
<h3 id="step-4-check-a-runs-status">Step 4: Check a run's status</h3>
<p>Use the <code>runId</code> returned by <code>start</code> to look up a run with <code>getRun</code>. For example, a Route Handler that a page can poll:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/runs/[runId]/route.ts"'><code>import { getRun } from 'workflow/api'

export async function GET(
  request: Request,
  { params }: RouteContext&lt;'/api/runs/[runId]'&gt;
) {
  const { runId } = await params
  const run = getRun(runId)

  if (!(await run.exists)) {
    return Response.json({ error: 'Run not found' }, { status: 404 })
  }

  return Response.json({ status: await run.status })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/runs/[runId]/route.js"'><code>import { getRun } from 'workflow/api'

export async function GET(request, { params }) {
  const { runId } = await params
  const run = getRun(runId)

  if (!(await run.exists)) {
    return Response.json({ error: 'Run not found' }, { status: 404 })
  }

  return Response.json({ status: await run.status })
}</code></pre>
<p>To send progress to the UI while a workflow runs, write to the run's stream from a step and read it with <code>run.getReadable()</code>. See <a href="https://workflow-sdk.dev/docs/foundations/streaming">Streaming</a>.</p>
<h3 id="step-5-wait-for-an-event">Step 5: Wait for an event</h3>
<p>A workflow can pause until something outside it happens, such as an approval or a webhook. Create a hook with a token you can reconstruct later, and await it:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="workflows/refund.ts"'><code>import { createHook } from 'workflow'
import { refundOrder } from '@/lib/payments'

export async function refundRequest(orderId: string) {
  'use workflow'

  const hook = createHook&lt;{ approved: boolean }&gt;({
    token: \`refund:\${orderId}\`,
  })

  // Pauses until the hook is resumed, without using any compute
  const { approved } = await hook

  if (approved) {
    await issueRefund(orderId)
  }
}

async function issueRefund(orderId: string) {
  'use step'
  await refundOrder(orderId)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="workflows/refund.js"'><code>import { createHook } from 'workflow'
import { refundOrder } from '@/lib/payments'

export async function refundRequest(orderId) {
  'use workflow'

  const hook = createHook({
    token: \`refund:\${orderId}\`,
  })

  // Pauses until the hook is resumed, without using any compute
  const { approved } = await hook

  if (approved) {
    await issueRefund(orderId)
  }
}

async function issueRefund(orderId) {
  'use step'
  await refundOrder(orderId)
}</code></pre>
<p>Resume the workflow from a Server Function with <code>resumeHook</code>. The token identifies the run, but it does not authorize the caller, so verify the user first:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { resumeHook } from 'workflow/api'
import { verifyAdmin } from '@/lib/auth'

export async function reviewRefund(orderId: string, approved: boolean) {
  await verifyAdmin()
  await resumeHook(\`refund:\${orderId}\`, { approved })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { resumeHook } from 'workflow/api'
import { verifyAdmin } from '@/lib/auth'

export async function reviewRefund(orderId, approved) {
  await verifyAdmin()
  await resumeHook(\`refund:\${orderId}\`, { approved })
}</code></pre>
<p>To receive an HTTP request from another service instead, use a <a href="https://workflow-sdk.dev/docs/foundations/hooks#understanding-webhooks">webhook</a>.</p>
<h2 id="inspecting-runs">Inspecting runs</h2>
<p>Workflow SDK records every run, step, retry, and sleep. During development, run <code>next dev</code> and open the local dashboard:</p>
<pre data-lang='bash title="Terminal"'><code>npx workflow web</code></pre>
<p>When you deploy to Vercel, runs appear in your project's dashboard. Your hosting provider may have a dedicated dashboard for workflows.</p>
<h2 id="deploying">Deploying</h2>
<p>Workflow SDK stores runs and queues jobs in a pluggable backend called a World. A World is separate from your <a href="#/docs/app/getting-started/deploying#adapters">deployment adapter</a>: the adapter deploys the workflow routes like any other Route Handler, and the World stores runs and calls those routes when work is queued.</p>
<ul>
<li><strong>Vercel</strong>: No configuration needed. Workflows run on <a href="https://vercel.com/docs/workflows">Vercel Workflow</a>.</li>
<li><strong>Node.js server or Docker container</strong>: When <a href="#/docs/app/guides/self-hosting">self-hosting</a>, use the <a href="https://workflow-sdk.dev/worlds/postgres">Postgres World</a>. Its worker needs a long-running process, which you start from <a href="#/docs/app/guides/instrumentation"><code>instrumentation.ts</code></a>. Its workflow execution route is unauthenticated by default, so <a href="https://workflow-sdk.dev/worlds/postgres#security">restrict access at your ingress or reverse proxy</a> before exposing the app publicly.</li>
<li><strong>Serverless platforms</strong>: Use a World whose queue calls your app over HTTP. See <a href="https://workflow-sdk.dev/worlds">Worlds</a>.</li>
</ul>
<p>Choose a World with the <code>WORKFLOW_TARGET_WORLD</code> environment variable. Outside Vercel, Workflow SDK uses the local World unless you set one. The local World keeps runs on the server's filesystem and is meant for development.</p>
<h2 id="next-steps">Next steps</h2>
<p>This guide covers the basics. For a complete app, see the <a href="https://github.com/vercel/next.js/tree/canary/examples/workflow">Workflow example</a>. To learn more, see the <a href="https://workflow-sdk.dev/docs">Workflow SDK documentation</a>:</p>
<ul>
<li><a href="https://workflow-sdk.dev/docs/foundations/workflows-and-steps">Workflows and steps</a></li>
<li><a href="https://workflow-sdk.dev/docs/foundations/errors-and-retries">Errors and retries</a></li>
<li><a href="https://workflow-sdk.dev/docs/foundations/hooks">Hooks and webhooks</a></li>
<li><a href="https://workflow-sdk.dev/docs/foundations/idempotency">Idempotency</a></li>
<li><a href="https://workflow-sdk.dev/docs/api-reference/workflow-next/with-workflow"><code>withWorkflow</code> options</a>, including <code>basePath</code> and route prefixes</li>
</ul>
<h2 id="api-reference">API Reference</h2>
<p>Learn more about the APIs used in this guide.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/after">after</a>: API Reference for the after function.</li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/maxDuration">maxDuration</a>: API reference for the maxDuration route segment config option.</li>
</ul>
`
})
