registerDocument("/docs/app/guides/ai-models", {
  ko: `<p>서버 엔드포인트에서 언어 모델을 호출하고 텍스트로 응답을 스트림하는 <a href="#/docs/app/getting-started/route-handlers">Route Handler</a>를 사용합니다. 서버에서 모델 통화를 유지하고 다음을 지원하는 호스트에서 작동.js 스트리밍. <a href="#/docs/app/guides/streaming#streaming-in-route-handlers">↗ Next.js streaming</a></p>
<p>이 가이드는 <a href="https://ai-sdk.dev">AI SDK</a>를 사용, 차세대 AI 애플리케이션을 구축하기위한 가장 널리 사용되는 패키지 중 하나 인 Next.js 뒤에 팀에 의해 생성 된 오픈 소스 TypeScript 툴킷. 그것은 생성 및 스트리밍 텍스트, 구조화 된 출력, 도구 통화, 및 모델 제공 업체의 채팅 인터페이스에 대한 통합 API를 제공합니다.</p>
<h2 id="install-the-ai-sdk">AI SDK 설치</h2>
<p>Next.js 프로젝트에서 <code>ai</code> 패키지를 설치하십시오. AI SDK 7은 Node.js 22 이상을 요구합니다.</p>
<pre data-lang="bash"><code>npm install ai@7</code></pre>
<h2 id="stream-a-response-from-a-route-handler">Route Handler의 응답을 스트리밍</h2>
<p><code>/api/generate</code>의 엔드포인트를 생성하면 <code>streamText</code>를 사용하여 평평한 텍스트 스트림을 반환합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/generate/route.ts"'><code>import { createTextStreamResponse, streamText, toTextStream } from 'ai'

export async function POST(request: Request) {
  const body = await request.json().catch(() =&gt; null)
  const prompt = body?.prompt

  if (typeof prompt !== 'string' || !prompt.trim()) {
    return Response.json({ error: 'A prompt is required' }, { status: 400 })
  }

  const result = streamText({
    model: 'anthropic/claude-sonnet-5',
    prompt,
  })

  return createTextStreamResponse({
    stream: toTextStream({ stream: result.stream }),
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/generate/route.js"'><code>import { createTextStreamResponse, streamText, toTextStream } from 'ai'

export async function POST(request) {
  const body = await request.json().catch(() =&gt; null)
  const prompt = body?.prompt

  if (typeof prompt !== 'string' || !prompt.trim()) {
    return Response.json({ error: 'A prompt is required' }, { status: 400 })
  }

  const result = streamText({
    model: 'anthropic/claude-sonnet-5',
    prompt,
  })

  return createTextStreamResponse({
    stream: toTextStream({ stream: result.stream }),
  })
}</code></pre>
<h2 id="connect-a-model-and-test-your-endpoint">모델을 연결하고 endpoint를 테스트</h2>
<p>AI SDK는 모델에 호출하기 위해 자격 증명을 필요로 합니다. AI SDK는 첫 번째 파티, OpenAI 호환 및 커뮤니티 제공업체를 지원합니다. AI SDK 공급자를 참조하거나 전용 공급자 패키지 또는 자체 호스팅 모델에 직접 연결하려는 경우 공급자를 선택. <a href="https://ai-sdk.dev/providers/ai-sdk-providers">↗ AI SDK Providers</a> <a href="https://ai-sdk.dev/docs/getting-started/choosing-a-provider">↗ Choosing a Provider</a></p>
<p>위에 표시된 <code>'provider/model'</code> 문자열을 전달할 때, AI SDK는 <a href="https://vercel.com/docs/ai-gateway">Vercel AI Gateway</a>를 기본적으로 사용합니다. AI Gateway는 <code>ai</code> 패키지로 구축되어 별도의 공급자 SDK를 설치하거나 여러 API 키 관리 없이 하나의 엔드포인트를 통해 제공업체를 통해 모델을 호출할 수 있습니다.</p>
<h3 id="set-up-ai-gateway">AI Gateway 설정</h3>
<p>AI Gateway를 통한 모델 요청은 청구 가능하며 Vercel 계정의 사용 가능한 신용 또는 청구 방법을 요구합니다.</p>
<ul>
<li><p>Vercel에서 AI SDK는 <code>AI_GATEWAY_API_KEY</code>이 설치되지 않을 때 배포의 짧은 라이브 OpenID Connect (OIDC) 토큰을 자동으로 사용합니다.</p>
</li>
<li><p>Vercel 프로젝트와 현지 개발의 경우 Vercel CLI를 사용하여 프로젝트를 연결하고 <code>VERCEL_OIDC_TOKEN</code>, <code>.env.local</code>를 포함한 개발 환경 변수를 끌어냅니다.</p>
<pre data-lang="bash"><code>vercel link
vercel env pull .env.local</code></pre>
<p>로컬 OIDC 토큰은 12시간 후에 만료됩니다. <code>vercel env pull .env.local</code>을 다시 실행하고 토큰을 새로 고침하기 위해 dev 서버를 다시 시작하십시오. <code>AI_GATEWAY_API_KEY</code>가 로컬 환경에서도 존재하는 경우 AI SDK는 OIDC 대신 핵심을 사용합니다.</p>
</li>
<li><p>다른 호스트 또는 unlinked 로컬 프로젝트에서, 서버 측 <code>AI_GATEWAY_API_KEY</code> 환경 변수를 설정하여 AI Gateway API 키에 인증. <a href="https://vercel.com/docs/ai-gateway/authentication-and-byok/api-keys">↗ AI Gateway API key</a></p>
</li>
</ul>
<h3 id="send-a-test-request">시험 요청 보내기</h3>
<p><code>npm run dev</code>을 가진 개발 서버를 시작하고, 그 후에 다른 맨끝에서 요구를 보내십시오:</p>
<pre data-lang="bash"><code>curl -N http://localhost:3000/api/generate \\
  -H 'Content-Type: application/json' \\
  -d '{"prompt":"Explain what a Next.js Route Handler does in one sentence."}'</code></pre>
<p>응답은 일반 텍스트로 인쇄합니다. <code>-N</code> 플래그는 컬의 출력 버퍼링을 비활성화하여 텍스트가 도착합니다.</p>
<p>Vercel 대시보드에서, 당신은 모델과 공급자가 각 요청을 제공 할 수 있습니다, 얼마나 많은 토큰을 사용, 그리고 <a href="https://vercel.com/docs/ai-gateway/observability-and-spend/logs">AI Gateway Logs</a>에 비용이.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p>청구 가능한 모델 앞에 unauthenticated public endpoint를 배포하지 마십시오. 이 루트 핸들러를 사용자들에게 배포하기 전에, 호출 할 수 있는 제어에 대한 인증 및 속도 제한을 추가하고 자주하는 방법을 추가하십시오. <a href="#/docs/app/guides/authentication">↗ authentication</a> <a href="#/docs/app/guides/backend-for-frontend#rate-limiting">↗ rate limiting</a></p>
</blockquote>
<h2 id="try-another-model">다른 모델을 시도</h2>
<p>AI Gateway를 사용하면 <code>model</code>을 <code>'google/gemini-3.5-flash'</code>로 바꾸고 요청을 반복하여 동일한 신속한 응답을 비교할 수 있습니다. 엔드포인트, SDK 및 자격은 동일하게 유지됩니다. 동일한 앱에서 다른 작업에 대해 다른 <code>model</code> ID도 사용할 수 있습니다. <code>model</code> 카탈로그에서 각 <code>model</code> 지원이 있는지 확인하십시오. <a href="https://vercel.com/ai-gateway/models">↗ model catalog</a></p>
<h2 id="add-a-fallback-model">가을 모델 추가</h2>
<p>요청이 다른 모델로 돌아올 경우, 기본 모델이 사용되지 않을 때, <code>providerOptions.gateway.models</code>의 목록 백업 모델. 도구 통화 또는 구조 출력과 같은 요청 사용 기능을 지원하는 백업을 선택하십시오.</p>
<pre data-lang='ts title="app/api/generate/route.ts"'><code>const result = streamText({
  model: 'anthropic/claude-sonnet-5',
  prompt,
  providerOptions: {
    gateway: {
      models: ['google/gemini-3.5-flash'],
    },
  },
})</code></pre>
<p>AI Gateway는 1 차 모델이 처음에 승리하고, 1 차 모델이 실패하면 각 백업 모델을 트리거합니다. 모델이 내리는 것을 참조하십시오. <a href="https://vercel.com/docs/ai-gateway/models-and-providers/model-fallbacks">↗ model fallbacks</a></p>
<h2 id="next-steps">다음 단계</h2>
<ul>
<li>채팅 인터페이스를 구축하십시오. AI SDK의 UI 메시지 스트림 및 <code>useChat</code> 후크를 사용하여 대화 기록을 관리하고 도구 통화와 같은 부품을 처리하십시오. AI SDK App Router 가이드 또는 Next.js Chatbot 템플릿을 참조하십시오. <a href="https://ai-sdk.dev/docs/getting-started/nextjs-app-router">↗ AI SDK App Router guide</a> <a href="https://github.com/vercel/chatbot">↗ Next.js Chatbot template</a></li>
<li>AI SDK를 살펴보세요. AI SDK 문서의 구조화된 출력, 도구 호출 및 에이전트에 대해 알아보세요. <a href="https://ai-sdk.dev/docs/introduction">↗ AI SDK documentation</a></li>
<li>기존 SDK를 연결하십시오. AI Gateway는 API 엔드포인트를 통해 호환되는 공급자 SDK를 지원합니다. 지원되는 SDK와 API를 참조하십시오. <a href="https://vercel.com/docs/ai-gateway/sdks-and-apis">↗ supported SDKs and APIs</a></li>
</ul>
<ul>
<li><a href="#/docs/app/getting-started/route-handlers">라우트 핸들러</a> — 웹 Request 및 Response API로 사용자 지정 요청 핸들러를 만듭니다.</li>
<li><a href="#/docs/app/guides/streaming">스트리밍</a>: 다음에 스트리밍이 어떻게 작동하나요?js와 그 데이터를 프로그레시브로 프로그레시브로 렌더링하는 방법을 알아보세요.</li>
<li>Environment 변수: Next.js 애플리케이션에서 <a href="#/docs/app/guides/environment-variables">환경 변수</a>를 추가하고 액세스하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>Use a <a href="#/docs/app/getting-started/route-handlers">Route Handler</a> to call a language model from a server endpoint and stream the response as text is generated. Keeping model calls on the server protects your credentials and works on any host that supports <a href="#/docs/app/guides/streaming#streaming-in-route-handlers">Next.js streaming</a>.</p>
<p>This guide uses the <a href="https://ai-sdk.dev">AI SDK</a>, an open-source TypeScript toolkit created by the team behind Next.js and one of the most widely used packages for building AI applications. It provides a unified API for generating and streaming text, structured outputs, tool calls, and chat interfaces across model providers.</p>
<h2 id="install-the-ai-sdk">Install the AI SDK</h2>
<p>Install the <code>ai</code> package in your Next.js project. AI SDK 7 requires Node.js 22 or later.</p>
<pre data-lang="bash"><code>npm install ai@7</code></pre>
<h2 id="stream-a-response-from-a-route-handler">Stream a response from a Route Handler</h2>
<p>Create an endpoint at <code>/api/generate</code> that accepts a prompt and returns a plain-text stream using <code>streamText</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/generate/route.ts"'><code>import { createTextStreamResponse, streamText, toTextStream } from 'ai'

export async function POST(request: Request) {
  const body = await request.json().catch(() =&gt; null)
  const prompt = body?.prompt

  if (typeof prompt !== 'string' || !prompt.trim()) {
    return Response.json({ error: 'A prompt is required' }, { status: 400 })
  }

  const result = streamText({
    model: 'anthropic/claude-sonnet-5',
    prompt,
  })

  return createTextStreamResponse({
    stream: toTextStream({ stream: result.stream }),
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/generate/route.js"'><code>import { createTextStreamResponse, streamText, toTextStream } from 'ai'

export async function POST(request) {
  const body = await request.json().catch(() =&gt; null)
  const prompt = body?.prompt

  if (typeof prompt !== 'string' || !prompt.trim()) {
    return Response.json({ error: 'A prompt is required' }, { status: 400 })
  }

  const result = streamText({
    model: 'anthropic/claude-sonnet-5',
    prompt,
  })

  return createTextStreamResponse({
    stream: toTextStream({ stream: result.stream }),
  })
}</code></pre>
<h2 id="connect-a-model-and-test-your-endpoint">Connect a model and test your endpoint</h2>
<p>To run the Route Handler, the AI SDK needs credentials to call a model. The AI SDK supports first-party, OpenAI-compatible, and community providers. See <a href="https://ai-sdk.dev/providers/ai-sdk-providers">AI SDK Providers</a> or <a href="https://ai-sdk.dev/docs/getting-started/choosing-a-provider">Choosing a Provider</a> if you want to connect directly to a dedicated provider package or a self-hosted model.</p>
<p>When you pass a <code>'provider/model'</code> string as shown above, the AI SDK uses <a href="https://vercel.com/docs/ai-gateway">Vercel AI Gateway</a> by default. AI Gateway is built into the <code>ai</code> package and lets you call models across providers through one endpoint without installing separate provider SDKs or managing multiple API keys.</p>
<h3 id="set-up-ai-gateway">Set up AI Gateway</h3>
<p>Model requests through AI Gateway are billable and require available credits or a billing method on your Vercel account.</p>
<ul>
<li><p><strong>On Vercel</strong>, the AI SDK uses your deployment's short-lived OpenID Connect (OIDC) token automatically when <code>AI_GATEWAY_API_KEY</code> is unset.</p>
</li>
<li><p><strong>For local development with a Vercel project</strong>, use the Vercel CLI to link your project and pull its development environment variables, including <code>VERCEL_OIDC_TOKEN</code>, to <code>.env.local</code>:</p>
<pre data-lang="bash"><code>vercel link
vercel env pull .env.local</code></pre>
<p>Local OIDC tokens expire after 12 hours. Run <code>vercel env pull .env.local</code> again and restart your dev server to refresh the token. If <code>AI_GATEWAY_API_KEY</code> is also present in your local environment, the AI SDK uses that key instead of OIDC.</p>
</li>
<li><p><strong>On another host or in an unlinked local project</strong>, authenticate with an <a href="https://vercel.com/docs/ai-gateway/authentication-and-byok/api-keys">AI Gateway API key</a> by setting the server-side <code>AI_GATEWAY_API_KEY</code> environment variable.</p>
</li>
</ul>
<h3 id="send-a-test-request">Send a test request</h3>
<p>Start the development server with <code>npm run dev</code>, then send a request from another terminal:</p>
<pre data-lang="bash"><code>curl -N http://localhost:3000/api/generate \\
  -H 'Content-Type: application/json' \\
  -d '{"prompt":"Explain what a Next.js Route Handler does in one sentence."}'</code></pre>
<p>The response prints as plain text. The <code>-N</code> flag disables curl's output buffering so text appears as it arrives.</p>
<p>In the Vercel dashboard, you can check which model and provider served each request, how many tokens it used, and what it cost in <a href="https://vercel.com/docs/ai-gateway/observability-and-spend/logs">AI Gateway Logs</a>.</p>
<blockquote>
<p><strong>Warning:</strong></p>
<p>Do not deploy an unauthenticated public endpoint in front of a billable model. Before exposing this Route Handler to users, add <a href="#/docs/app/guides/authentication">authentication</a> and <a href="#/docs/app/guides/backend-for-frontend#rate-limiting">rate limiting</a> to control who can call it and how often.</p>
</blockquote>
<h2 id="try-another-model">Try another model</h2>
<p>With AI Gateway, you can compare responses for the same prompt by changing <code>model</code> to <code>'google/gemini-3.5-flash'</code> and repeating the request. The endpoint, SDK, and credentials stay the same. You can also use different model IDs for different tasks in the same app. Check which features each model supports in the <a href="https://vercel.com/ai-gateway/models">model catalog</a>.</p>
<h2 id="add-a-fallback-model">Add a fallback model</h2>
<p>If a request should fall back to another model when the primary model is unavailable, list backup models in <code>providerOptions.gateway.models</code>. Choose backups that support the features your request uses, such as tool calls or structured output.</p>
<pre data-lang='ts title="app/api/generate/route.ts"'><code>const result = streamText({
  model: 'anthropic/claude-sonnet-5',
  prompt,
  providerOptions: {
    gateway: {
      models: ['google/gemini-3.5-flash'],
    },
  },
})</code></pre>
<p>AI Gateway tries the primary model first, then tries each backup model in order if the primary model fails. See <a href="https://vercel.com/docs/ai-gateway/models-and-providers/model-fallbacks">model fallbacks</a>.</p>
<h2 id="next-steps">Next steps</h2>
<ul>
<li><strong>Build a chat interface.</strong> Use the AI SDK's UI message stream and <code>useChat</code> hook to manage conversation history and handle parts such as tool calls. See the <a href="https://ai-sdk.dev/docs/getting-started/nextjs-app-router">AI SDK App Router guide</a> or the <a href="https://github.com/vercel/chatbot">Next.js Chatbot template</a>.</li>
<li><strong>Explore the AI SDK.</strong> Learn about structured outputs, tool calling, and agents in the <a href="https://ai-sdk.dev/docs/introduction">AI SDK documentation</a>.</li>
<li><strong>Connect an existing SDK.</strong> AI Gateway also supports compatible provider SDKs through its API endpoints. See <a href="https://vercel.com/docs/ai-gateway/sdks-and-apis">supported SDKs and APIs</a>.</li>
</ul>
<ul>
<li><a href="#/docs/app/getting-started/route-handlers">Route Handlers</a>: Create custom request handlers with Next.js Route Handlers using the Web Request and Response APIs.</li>
<li><a href="#/docs/app/guides/streaming">Streaming</a>: Learn how streaming works in Next.js and how to use it to progressively render UI as data becomes available.</li>
<li><a href="#/docs/app/guides/environment-variables">Environment Variables</a>: Learn to add and access environment variables in your Next.js application.</li>
</ul>
`
})
